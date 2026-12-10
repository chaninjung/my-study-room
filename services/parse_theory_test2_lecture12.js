"use strict";

const fs = require("fs");

function clean(value) {
  return String(value || "")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseQuestions(markdown) {
  const body = markdown.split("## Answer key")[0];
  const pattern = /### Q(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=\n### Q\d+\.\s+|\n---\n\n## Answer key|$)/g;
  const questions = [];
  let match;
  while ((match = pattern.exec(body)) !== null) {
    const number = Number(match[1]);
    const title = clean(match[2]);
    const content = match[3].trim();
    const optionMatches = [...content.matchAll(/^- \*\*([A-Z])\.\*\*\s+(.+)$/gm)];
    if (!optionMatches.length) throw new Error(`Q${number} has no options.`);
    const prompt = clean(`${title}\n${content.slice(0, optionMatches[0].index)}`);
    const options = optionMatches.map((item) => clean(item[2]));
    questions.push({
      id: `T2-L12-${String(number).padStart(3, "0")}`,
      number,
      part: "A",
      lecture: "Lecture 12",
      topic: title,
      topic_en: title,
      topic_ko: title,
      scope: "t2",
      category: "Lecture 12 predicted practice",
      prompt,
      prompt_en: prompt,
      prompt_ko: prompt,
      options,
      options_en: options,
      options_ko: options,
      correct: [],
      explanation: "",
      explanation_en: "",
      explanation_ko: "",
      source: "theory-test-2-lecture12-practice"
    });
  }
  if (questions.length !== 18) {
    throw new Error(`Expected 18 Lecture 12 questions, parsed ${questions.length}.`);
  }
  return questions;
}

function applyAnswers(markdown, questions) {
  const answerPart = markdown.split("## Answer key")[1];
  if (!answerPart) throw new Error("Answer key was not found.");
  const byNumber = new Map(questions.map((question) => [question.number, question]));
  const answerPattern = /^\| (\d+) \| ([A-Z](?:,\s*[A-Z])*) \|$/gm;
  const explanationPattern = /\*\*Q(\d+)\.\*\*\s+([\s\S]*?)(?=\n\*\*Q\d+\.\*\*|$)/g;
  let answerCount = 0;
  let match;
  while ((match = answerPattern.exec(answerPart)) !== null) {
    const question = byNumber.get(Number(match[1]));
    if (!question) throw new Error(`Answer found for unknown Q${match[1]}.`);
    question.correct = match[2].split(/,\s*/);
    answerCount += 1;
  }
  if (answerCount !== questions.length) {
    throw new Error(`Expected ${questions.length} answer rows, parsed ${answerCount}.`);
  }

  const explanationPart = markdown.split("## Explanations")[1] || "";
  let explanationCount = 0;
  while ((match = explanationPattern.exec(explanationPart)) !== null) {
    const question = byNumber.get(Number(match[1]));
    if (!question) throw new Error(`Explanation found for unknown Q${match[1]}.`);
    const explanation = clean(match[2]);
    question.explanation = explanation;
    question.explanation_en = explanation;
    question.explanation_ko = explanation;
    explanationCount += 1;
  }
  if (explanationCount !== questions.length) {
    throw new Error(`Expected ${questions.length} explanations, parsed ${explanationCount}.`);
  }
}

function buildPayload(markdown) {
  const questions = parseQuestions(markdown);
  applyAnswers(markdown, questions);
  return {
    questions,
    mock: {
      id: "t2-extra-lecture-12",
      label: "Lecture 12 · 18문항 예상문제",
      label_en: "Lecture 12 · 18 predicted questions",
      scope: "t2",
      kind: "lecture",
      minutes: 54,
      pass: 9,
      questions: questions.map((question) => question.id)
    }
  };
}

function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node parse_theory_test2_lecture12.js <source.md>");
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
