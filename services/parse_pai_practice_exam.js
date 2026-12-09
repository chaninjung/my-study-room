"use strict";

const fs = require("fs");

function clean(value) {
  return String(value || "")
    .replace(/\*\*/g, "")
    .replace(/<details>|<\/details>|<summary>Show answer<\/summary>/g, "")
    .trim();
}

function topicInfo(prefix) {
  if (prefix === "AI") return { scope: "general", lecture: "AI in General" };
  if (prefix === "S") return { scope: "search", lecture: "Search" };
  if (prefix === "ML") return { scope: "ml", lecture: "Machine Learning" };
  throw new Error(`Unknown PAI question prefix: ${prefix}`);
}

function parsePart(text, partNumber) {
  const pattern = /### (AI|S|ML)-(\d+)( \(multi\))?\.\s+([^\n]+)\n([\s\S]*?)(?=\n### (?:AI|S|ML)-\d+|\n# Part 2:|\n# Part 1:|$)/g;
  const questions = [];
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const prefix = match[1];
    const sourceNumber = Number(match[2]);
    const isMulti = Boolean(match[3]);
    const topic = topicInfo(prefix);
    const block = match[5];
    const options = [...block.matchAll(/^- \[ \] \*\*([A-Z])\.\*\*\s+(.+)$/gm)]
      .map((item) => ({ letter: item[1], text: clean(item[2]) }));
    if (!options.length) throw new Error(`PAI ${prefix}-${sourceNumber} has no options.`);
    const answer = block.match(/\*\*Answer:\s*([A-Z](?:,\s*[A-Z])*)\*\*/);
    if (!answer) throw new Error(`PAI ${prefix}-${sourceNumber} has no answer.`);
    const explanationStart = block.indexOf(answer[0]) + answer[0].length;
    const explanation = clean(block.slice(explanationStart))
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    const partSuffix = isMulti ? "M" : "S";
    questions.push({
      id: `PAI-FULL-${partSuffix}-${prefix}-${String(sourceNumber).padStart(2, "0")}`,
      course: "pai",
      scope: "pai-full-practice",
      sourceNumber,
      lecture: topic.lecture,
      part: partNumber === 1 ? "A" : "B",
      group: "pai-full-practice",
      tier: "A",
      topic: clean(match[4]),
      prompt: clean(match[4]),
      pdfPrompt: clean(match[4]),
      options: options.map((item) => item.text),
      correct: answer[1].split(/,\s*/),
      explanation,
      prompt_en: clean(match[4]),
      options_en: options.map((item) => item.text),
      explanation_en: explanation,
      source: "pai-practice-exam-markdown",
      mockOnly: true,
      selectAll: isMulti
    });
  }
  return questions;
}

function buildPayload(markdown) {
  const part1 = markdown.split("# Part 1: Single answer")[1];
  const part2 = markdown.split("# Part 2: Select all that apply")[1];
  if (!part1 || !part2) throw new Error("Both PAI practice-exam parts are required.");
  const part1Questions = parsePart(part1.split("# Part 2: Select all that apply")[0], 1);
  const part2Questions = parsePart(part2, 2);
  if (part1Questions.length !== 118) {
    throw new Error(`Expected 118 Part 1 questions, parsed ${part1Questions.length}.`);
  }
  if (part2Questions.length !== 58) {
    throw new Error(`Expected 58 Part 2 questions, parsed ${part2Questions.length}.`);
  }
  const questions = [...part1Questions, ...part2Questions];
  const topicMocks = [
    {
      id: "pai-topic-ai-general",
      label: "1. 교수님 질문 · AI in General · 12문항",
      label_en: "1. Lecturer-provided questions · AI in General · 12",
      questions: part1Questions.filter((q) => q.id.startsWith("PAI-FULL-S-AI-"))
    },
    {
      id: "pai-topic-search-basics",
      label: "2. 교수님 질문 · Search basics · 22문항",
      label_en: "2. Lecturer-provided questions · Search basics · 22",
      questions: part1Questions.filter((q) => q.id.startsWith("PAI-FULL-S-S-") && q.sourceNumber <= 22)
    },
    {
      id: "pai-topic-graph-search",
      label: "3. 교수님 질문 · Graph search · 26문항",
      label_en: "3. Lecturer-provided questions · Graph search · 26",
      questions: part1Questions.filter((q) => q.id.startsWith("PAI-FULL-S-S-") && q.sourceNumber >= 23 && q.sourceNumber <= 48)
    },
    {
      id: "pai-topic-games-evolution",
      label: "4. 교수님 질문 · Games and evolutionary algorithms · 19문항",
      label_en: "4. Lecturer-provided questions · Games/evolution · 19",
      questions: part1Questions.filter((q) => q.id.startsWith("PAI-FULL-S-S-") && q.sourceNumber >= 49 && q.sourceNumber <= 67)
    },
    {
      id: "pai-topic-supervised",
      label: "5. 교수님 질문 · Supervised learning · 20문항",
      label_en: "5. Lecturer-provided questions · Supervised learning · 20",
      questions: part1Questions.filter((q) => q.id.startsWith("PAI-FULL-S-ML-") &&
        ((q.sourceNumber >= 1 && q.sourceNumber <= 16) || (q.sourceNumber >= 22 && q.sourceNumber <= 25)))
    },
    {
      id: "pai-topic-text-unsupervised",
      label: "6. 교수님 질문 · Text and unsupervised learning · 19문항",
      label_en: "6. Lecturer-provided questions · Text/unsupervised · 19",
      questions: part1Questions.filter((q) => q.id.startsWith("PAI-FULL-S-ML-") &&
        ((q.sourceNumber >= 17 && q.sourceNumber <= 21) || (q.sourceNumber >= 26 && q.sourceNumber <= 39)))
    }
  ].map((item) => ({
    id: item.id,
    label: item.label,
    label_en: item.label_en,
    scope: "all",
    kind: "topic",
    minutes: Math.max(30, item.questions.length * 2),
    pass: Math.ceil(item.questions.length * 0.6),
    questions: item.questions.map((question) => question.id)
  }));
  const expectedCounts = [12, 22, 26, 19, 20, 19];
  topicMocks.forEach((mock, index) => {
    if (mock.questions.length !== expectedCounts[index]) {
      throw new Error(`${mock.id} expected ${expectedCounts[index]} questions, got ${mock.questions.length}.`);
    }
  });
  return {
    questions,
    topicMocks,
    mock: {
      id: "pai-full-practice-exam",
      label: "교수님 질문 Full Mock · PAI 전체 연습시험 176문항",
      label_en: "Full Mock · Lecturer-provided PAI questions (176)",
      scope: "all",
      kind: "extra",
      minutes: 240,
      pass: 88,
      questions: questions.map((question) => question.id)
    }
  };
}

function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node parse_pai_practice_exam.js <source.md>");
  process.stdout.write(JSON.stringify(buildPayload(fs.readFileSync(source, "utf8"))));
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = { buildPayload };
