"use strict";

const fs = require("fs");

const topics = [
  "Denoising autoencoder",
  "Undercomplete autoencoder",
  "Confusion matrix",
  "Attention formula",
  "Convolution 15 × 20",
  "Convolution 20 × 25",
  "CNN / pooling",
  "Vanilla RNN",
  "Sequence task types",
  "Tokenization / masking",
  "Model families",
  "Gradients / BatchNorm / ResNet"
];

function clean(value) {
  return String(value || "").replace(/\r/g, "").trim();
}

function parse(markdown) {
  const questions = [];
  const pattern = /### Q(\d+)\.\s+([\s\S]*?)(?=\n### Q\d+\.|\n---\s*\n## Answer key)/g;
  let match;
  while ((match = pattern.exec(markdown)) !== null) {
    const number = Number(match[1]);
    const block = match[2].trim();
    const detailStart = block.indexOf("<details><summary>Answer</summary>");
    if (detailStart < 0) throw new Error(`Q${number} is missing its answer block.`);
    const questionText = block.slice(0, detailStart).trim();
    const detail = block.slice(detailStart);
    const detailEnd = detail.indexOf("</details>");
    if (detailEnd < 0) throw new Error(`Q${number} answer block is not closed.`);
    const answerText = detail.slice("<details><summary>Answer</summary>".length, detailEnd).trim();
    const optionMatches = [...questionText.matchAll(/^- ([A-Z])\.\s+(.+)$/gm)];
    if (!optionMatches.length) throw new Error(`Q${number} has no options.`);
    const prompt = clean(questionText.slice(0, optionMatches[0].index));
    const options = optionMatches.map((item) => clean(item[2]));
    const answerMatch = /^\*\*([^*]+)\*\*/m.exec(answerText);
    if (!answerMatch) throw new Error(`Q${number} is missing its correct-answer line.`);
    const correct = answerMatch[1].split(/,\s*/).map((item) => item.trim());
    if (correct.some((item) => !/^[A-Z]$/.test(item) || item.charCodeAt(0) - 65 >= options.length)) {
      throw new Error(`Q${number} has an invalid correct-answer label.`);
    }
    const explanation = clean(answerText.replace(/^\*\*[^*]+\*\*\s*/, ""));
    questions.push({
      id: `DND-T2-PAST-Q${String(number).padStart(2, "0")}`,
      part: "A",
      lecture: "Lecture 7–12",
      topic: topics[number - 1] || "Past Theory test 2",
      topic_en: topics[number - 1] || "Past Theory test 2",
      topic_ko: topics[number - 1] || "기출 Theory test 2",
      prompt,
      prompt_en: prompt,
      prompt_ko: prompt,
      options,
      options_en: options,
      options_ko: options,
      correct,
      explanation,
      explanation_en: explanation,
      explanation_ko: explanation,
      source: "dnd-past-theory-test-2-merged",
      scope: "t2"
    });
  }
  if (questions.length !== 12) {
    throw new Error(`Expected 12 questions, parsed ${questions.length}.`);
  }
  const optionCount = questions.reduce((sum, question) => sum + question.options.length, 0);
  if (optionCount !== 82) {
    throw new Error(`Expected 82 options, parsed ${optionCount}.`);
  }
  return {
    id: "dnd-t2-merged-2026-05-12",
    title: "DND Theory Test 2 — Merged Practice Exam (12 May 2026)",
    body: "Private merged practice built from three versions of the previous Theory test 2. Twelve questions and all 82 unique option statements are included.",
    minutes: 35,
    questions
  };
}

if (require.main === module) {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node parse_dnd_theory_test2_merged_practice.js <source.md>");
  const markdown = fs.readFileSync(source, "utf8");
  process.stdout.write(JSON.stringify({ personal: { actualExamPapers: [parse(markdown)] } }));
}

module.exports = { parse };
