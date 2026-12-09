"use strict";

const fs = require("fs");

const lectureNames = {
  1: "Introduction and history of AI",
  2: "State-space model",
  3: "Local search and heuristics",
  4: "Backtracking",
  5: "Graph search",
  6: "Two-player games",
  7: "Evolutionary algorithms",
  8: "NumPy and SciPy",
  9: "Neural networks",
  10: "Text processing and experiments",
  11: "Word embeddings and spaCy",
  12: "Recurrent neural networks",
  13: "Unsupervised learning"
};

function clean(value) {
  return String(value || "")
    .replace(/\*\*/g, "")
    .replace(/<details>|<\/details>|<summary>Show answer<\/summary>/g, "")
    .trim();
}

function buildPayload(markdown) {
  const pattern = /### L(\d+)-(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=\n### L\d+-\d+\.|\n## \d+\.|$)/g;
  const questions = [];
  let match;
  while ((match = pattern.exec(markdown)) !== null) {
    const lecture = Number(match[1]);
    const sourceNumber = Number(match[2]);
    const title = clean(match[3]);
    const block = match[4];
    const options = [...block.matchAll(/^- \[ \] \*\*([A-Z])\.\*\*\s+(.+)$/gm)]
      .map((item) => clean(item[2]));
    const answer = block.match(/\*\*Answer:\s*([A-Z](?:,\s*[A-Z])*)\*\*/);
    if (!options.length || !answer) {
      throw new Error(`L${lecture}-${sourceNumber} is missing options or an answer.`);
    }
    const explanationStart = block.indexOf(answer[0]) + answer[0].length;
    const important = /^\u2605/.test(match[3].trim());
    const prompt = title.replace(/^\u2605\s*/, "");
    questions.push({
      id: `PAI-LECTURE-EXTRA-L${String(lecture).padStart(2, "0")}-${String(sourceNumber).padStart(2, "0")}`,
      course: "pai",
      scope: "pai-lecture-extra",
      sourceNumber,
      lecture: `Lecture ${lecture}: ${lectureNames[lecture]}`,
      part: "A",
      group: "pai-lecture-extra",
      tier: important ? "A" : "B",
      topic: lectureNames[lecture],
      prompt,
      prompt_en: prompt,
      options,
      options_en: options,
      correct: answer[1].split(/,\s*/),
      explanation: clean(block.slice(explanationStart)),
      explanation_en: clean(block.slice(explanationStart)),
      source: "pai-ai-generated-lecture-extra",
      mockOnly: true,
      aiGenerated: true,
      selectAll: prompt.includes("Select all that apply")
    });
  }
  if (questions.length !== 169) {
    throw new Error(`Expected 169 lecture-based questions, parsed ${questions.length}.`);
  }
  const importantCount = questions.filter((question) => question.tier === "A").length;
  if (importantCount !== 61) {
    throw new Error(`Expected 61 starred questions, parsed ${importantCount}.`);
  }
  return {
    questions,
    mock: {
      id: "pai-ai-lecture-extra",
      label: "AI 강의 기반 추가 예측문제 · 169문항",
      label_en: "AI-generated lecture review Mock · 169 questions",
      scope: "all",
      kind: "extra",
      minutes: 240,
      pass: 85,
      questions: questions.map((question) => question.id)
    }
  };
}

function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node parse_pai_extra_questions.js <source.md>");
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
