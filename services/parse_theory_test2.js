"use strict";

const fs = require("fs");

const categoryNames = [
  { name: "Metrics", ko: "지표", lecture: "Lecture 7", start: 1, end: 14 },
  { name: "Data augmentation", ko: "데이터 증강", lecture: "Lecture 7", start: 15, end: 23 },
  { name: "Convolutional Networks", ko: "합성곱 신경망", lecture: "Lecture 8", start: 24, end: 45 },
  { name: "Unstable gradient problem", ko: "불안정 기울기", lecture: "Lecture 9", start: 46, end: 55 },
  { name: "Transfer learning", ko: "전이학습", lecture: "Lecture 9", start: 56, end: 60 },
  { name: "Recurrent Neural Networks", ko: "순환 신경망", lecture: "Lecture 10", start: 61, end: 75 },
  { name: "Attention-based networks", ko: "어텐션 기반 신경망", lecture: "Lecture 11", start: 76, end: 88 },
  { name: "Representation of natural language", ko: "자연어 표현", lecture: "Lecture 11", start: 89, end: 103 },
  { name: "Transformers", ko: "트랜스포머", lecture: "Lecture 12", start: 104, end: 108 },
  { name: "Unsupervised learning", ko: "비지도학습", lecture: "Lecture 12", start: 109, end: 119 }
];

function cleanInlineMarkdown(value) {
  return String(value || "")
    .replace(/\*\*/g, "")
    .replace(/^\s+|\s+$/g, "")
    .replace(/[ \t]+\n/g, "\n");
}

function categoryFor(number) {
  return categoryNames.find((item) => number >= item.start && number <= item.end);
}

function parseQuestions(markdown) {
  const questionsPart = markdown.split("# Part I – Questions")[1];
  if (!questionsPart) throw new Error("Part I – Questions was not found.");
  const body = questionsPart.split("# Part II – Answer Key")[0];
  const pattern = /\*\*Q(\d+)\.\*\*\s+\[([^\]]+)]\s+([\s\S]*?)(?=\n\*\*Q\d+\.\*\*|\n## \d+\. |\n---\s*\n# Part II|$)/g;
  const questions = [];
  let match;
  while ((match = pattern.exec(body)) !== null) {
    const number = Number(match[1]);
    const category = categoryFor(number);
    if (!category) throw new Error(`No category mapping exists for Q${number}.`);
    const content = match[3].trim();
    const optionMatches = [...content.matchAll(/^- ([A-Z])\) (.+)$/gm)];
    if (!optionMatches.length) throw new Error(`Q${number} has no options.`);
    const promptEnd = optionMatches[0].index;
    const prompt = cleanInlineMarkdown(content.slice(0, promptEnd));
    const options = optionMatches.map((item) => cleanInlineMarkdown(item[2]));
    questions.push({
      id: `T2-Q${String(number).padStart(3, "0")}`,
      number,
      part: "A",
      lecture: category.lecture,
      topic: category.name,
      topic_en: category.name,
      topic_ko: category.ko,
      scope: "t2",
      category: category.name,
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
      source: "professor-theory-test-2"
    });
  }
  if (questions.length !== 119) {
    throw new Error(`Expected 119 questions, parsed ${questions.length}.`);
  }
  return questions;
}

function applyAnswers(markdown, questions) {
  const answersPart = markdown.split("# Part II – Answer Key")[1];
  if (!answersPart) throw new Error("Part II – Answer Key was not found.");
  const answerBody = answersPart.split("# Part III – Formula cheat sheet")[0];
  const pattern = /\*\*Q(\d+) → ([A-Z](?:, [A-Z])*)\.\*\*\s*([\s\S]*?)(?=\n\*\*Q\d+ →|\n## \d+\. |\n---\s*\n# Part III|$)/g;
  const byId = new Map(questions.map((question) => [question.number, question]));
  let match;
  let count = 0;
  while ((match = pattern.exec(answerBody)) !== null) {
    const question = byId.get(Number(match[1]));
    if (!question) throw new Error(`Answer found for unknown Q${match[1]}.`);
    const correct = match[2].split(/,\s*/);
    const explanation = cleanInlineMarkdown(match[3]);
    question.correct = correct;
    question.explanation = explanation;
    question.explanation_ko = explanation;
    question.explanation_en = `See the Korean explanation. Correct statements: ${correct.join(", ")}.`;
    count += 1;
  }
  if (count !== questions.length) {
    throw new Error(`Expected ${questions.length} answer keys, parsed ${count}.`);
  }
}

function buildPayload(markdown) {
  const questions = parseQuestions(markdown);
  applyAnswers(markdown, questions);
  const allIds = questions.map((question) => question.id);
  const mocks = [
    {
      id: "t2-professor-mock",
      label: "Mock · Professor's Theory test 2",
      label_en: "Mock · Professor's Theory test 2",
      scope: "t2",
      kind: "extra",
      minutes: 180,
      pass: 60,
      questions: allIds
    }
  ];
  categoryNames.forEach((category, index) => {
    const ids = questions
      .filter((question) => question.category === category.name)
      .map((question) => question.id);
    mocks.push({
      id: `t2-category-${String(index + 1).padStart(2, "0")}`,
      label: `${index + 1}. ${category.ko} · ${ids.length}문항`,
      label_en: `${index + 1}. ${category.name} · ${ids.length} questions`,
      scope: "t2",
      kind: "category",
      minutes: Math.max(20, Math.ceil(ids.length * 2)),
      pass: Math.ceil(ids.length * 0.5),
      questions: ids
    });
  });
  return { questions, mocks };
}

function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node parse_theory_test2.js <source.md>");
  const markdown = fs.readFileSync(source, "utf8");
  process.stdout.write(JSON.stringify(buildPayload(markdown)));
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
