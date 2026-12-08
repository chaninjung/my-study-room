"use strict";

const fs = require("fs");

function clean(value) {
  return String(value || "").replace(/\*\*/g, "").trim();
}

function lectureFor(number) {
  if (number >= 1 && number <= 7) return 7;
  if (number >= 8 && number <= 13) return 8;
  if (number >= 14 && number <= 19) return 9;
  if (number >= 20 && number <= 25) return 10;
  if (number >= 26 && number <= 31) return 11;
  return {
    32: 8,
    33: 9,
    34: 11,
    35: 11,
    36: 11,
    37: 7,
    38: 8,
    39: 8,
    40: 11
  }[number];
}

function parseQuestions(markdown) {
  const body = markdown.split("## Answer key")[0];
  const pattern = /\*\*E(\d+)\.\*\*\s+([\s\S]*?)(?=\n\*\*E\d+\.\*\*|\n## |\n---\n|$)/g;
  const questions = [];
  let match;
  while ((match = pattern.exec(body)) !== null) {
    const number = Number(match[1]);
    const lecture = lectureFor(number);
    if (!lecture) throw new Error(`No lecture mapping exists for E${number}.`);
    const content = match[2].trim();
    const options = [...content.matchAll(/^- ([A-Z])\) (.+)$/gm)];
    if (!options.length) throw new Error(`E${number} has no options.`);
    const prompt = clean(content.slice(0, options[0].index).replace(/^\(([^)]+)\)\s*/, ""));
    const optionValues = options.map((item) => clean(item[2]));
    questions.push({
      id: `T2-E${String(number).padStart(3, "0")}`,
      number,
      part: "A",
      lecture: `Lecture ${lecture}`,
      topic: `Lecture ${lecture}`,
      topic_en: `Lecture ${lecture} extra practice`,
      topic_ko: `강의 ${lecture} 추가 연습`,
      scope: "t2",
      category: `Lecture ${lecture}`,
      prompt,
      prompt_en: prompt,
      prompt_ko: prompt,
      options: optionValues,
      options_en: optionValues,
      options_ko: optionValues,
      correct: [],
      explanation: "",
      explanation_en: "",
      explanation_ko: "",
      source: "theory-test-2-extra-lectures"
    });
  }
  if (questions.length !== 40) {
    throw new Error(`Expected 40 questions, parsed ${questions.length}.`);
  }
  return questions;
}

function applyAnswers(markdown, questions) {
  const answerPart = markdown.split("## Answer key")[1];
  if (!answerPart) throw new Error("Answer key was not found.");
  const byNumber = new Map(questions.map((question) => [question.number, question]));
  const pattern = /^\| E(\d+) \| ([A-Z ]+) \| ([\s\S]*?) \|$/gm;
  let match;
  let count = 0;
  while ((match = pattern.exec(answerPart)) !== null) {
    const question = byNumber.get(Number(match[1]));
    if (!question) throw new Error(`Answer found for unknown E${match[1]}.`);
    const correct = match[2].trim().split(/\s+/);
    const explanation = clean(match[3]);
    question.correct = correct;
    question.explanation = explanation;
    question.explanation_en = explanation;
    question.explanation_ko = explanation;
    count += 1;
  }
  if (count !== 40) throw new Error(`Expected 40 answer rows, parsed ${count}.`);
}

function buildPayload(markdown) {
  const questions = parseQuestions(markdown);
  applyAnswers(markdown, questions);
  const mocks = [];
  [11, 10, 9, 8, 7].forEach((lecture) => {
    const ids = questions
      .filter((question) => question.lecture === `Lecture ${lecture}`)
      .map((question) => question.id);
    mocks.push({
      id: `t2-extra-lecture-${String(lecture).padStart(2, "0")}`,
      label: `Lecture ${lecture} · ${ids.length}문항`,
      label_en: `Lecture ${lecture} · ${ids.length} questions`,
      scope: "t2",
      kind: "lecture",
      minutes: Math.max(20, ids.length * 3),
      pass: Math.ceil(ids.length / 2),
      questions: ids
    });
  });
  return { questions, mocks };
}

function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node parse_theory_test2_extra.js <source.md>");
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
