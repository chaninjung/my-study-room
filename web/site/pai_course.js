/* Principle of Artificial Intelligence — course-specific study guide and exam briefing. */
(function () {
  "use strict";
  function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function ko(lang, a, b) { return lang === "en" ? b : a; }

  function topicTaskCards(lang) {
    var tasks = [
      ["pai-topic-ai-general", "AI in General", "12"],
      ["pai-topic-search-basics", "Search basics", "22"],
      ["pai-topic-graph-search", "Graph search", "26"],
      ["pai-topic-games-evolution", "Games and evolutionary algorithms", "19"],
      ["pai-topic-supervised", "Supervised learning", "20"],
      ["pai-topic-text-unsupervised", "Text and unsupervised learning", "19"]
    ];
    return tasks.map(function (task, index) {
      return '<button type="button" class="paiTopic" data-pai-mock="' + task[0] + '">' +
        '<span>' + (index + 1) + ". " + esc(task[1]) + '</span><b>' + task[2] + '</b>' +
        '<small>' + ko(lang, "개별 연습 시작", "Start topic task") + '</small><i>→</i></button>';
    }).join("");
  }

  function overview(host, lang) {
    if (!host) return;
    var scoped = window.__app && window.__app.scopedQuestions ? window.__app.scopedQuestions().length : 118;
    host.innerHTML = '<div class="paiCourse">' +
      '<section class="paiLead"><div><span class="paiKicker">PRINCIPLE OF ARTIFICIAL INTELLIGENCE</span><h1>' + ko(lang, "176문항 Full Mock과 주요문제 시험지", "One 176-question Full Mock and a priority exam") + '</h1><p>' + ko(lang, "교수님이 준 118개 질문에 더해, 반복해서 틀린 46문항을 별도의 주요문제 시험지로 풀 수 있습니다.", "In addition to the lecturer\'s 118 questions, practise 46 repeatedly missed questions in a separate priority exam.") + '</p></div><div class="paiCount"><b>9</b><span>' + ko(lang, "연습 세트", "practice sets") + '</span></div></section>' +
      '<section class="paiUrgent"><div><span>NEPTUN · EXAM NOTICE</span><h2>' + ko(lang, "등록 먼저 확인하고, 차시에 맞춰 오세요", "Register first and follow your assigned turn") + '</h2><p>' + ko(lang, "현재 Neptun 등록 가능 · 약 48시간 전 마감 · 최대 2회 응시. A–J 1차시, K–Z 2차시. Z 코드는 전체 시작 30분 후 도착합니다. 마지막 강의와 퀴즈는 온라인입니다.", "Neptun registration is open and closes about 48 hours before the exam · at most two attempts. A–J take turn 1 and K–Z take turn 2. Z-code students arrive 30 minutes later. The last lecture and quiz are online.") + '</p></div><button type="button" class="paiButton paiButtonLight" data-pai-nav="calendar">' + ko(lang, "내 Z 코드 일정 보기", "View my Z-code schedule") + '</button></section>' +
      '<section class="paiPractice" style="background:linear-gradient(135deg,#fff4df,#fff9ef)"><div><span class="paiKicker">PERSONAL REVIEW · WRONG ANSWERS · 46 QUESTIONS</span><h2>' + ko(lang, "내가 자주 틀린 주요문제 46문항", "My 46 priority wrong-answer questions") + '</h2><p>' + ko(lang, "추가한 오답 목록을 한 장의 시험지로 만들었습니다. 제한시간은 60분이며, 제출 후 해설과 함께 복습할 수 있습니다.", "Your updated wrong-answer list is now one separate 46-question exam. It runs for 60 minutes and includes review explanations after submission.") + '</p></div><div class="paiActions"><button type="button" class="paiButton" data-pai-mock="pai-priority-wrong-answers">' + ko(lang, "주요문제 시험지 시작", "Start the priority exam") + '</button></div></section>' +
      '<section class="paiSection"><div class="paiSectionHead"><div><span class="paiKicker">PROFESSOR-PROVIDED QUESTIONS · 6 TOPIC TASKS</span><h2>' + ko(lang, "교수님이 준 118개 질문을 6개 task로 풀기", "Practice the lecturer's 118 questions in 6 tasks") + '</h2></div></div><p class="paiFine">' + ko(lang, "질문 원문은 교수님이 제공한 자료입니다. 객관식 보기·정답·해설은 공식 답안이 아니라 제가 만든 연습용 버전입니다.", "The question prompts were provided by the lecturer. The multiple-choice options, keys and explanations are independently authored study aids, not official answers.") + '</p><div class="paiTopicGrid">' + topicTaskCards(lang) + '</div></section>' +
      '<section class="paiPractice"><div><span class="paiKicker">PROFESSOR-PROVIDED QUESTIONS · FULL MOCK · 176 QUESTIONS</span><h2>' + ko(lang, "교수님 질문 전체 176문항", "The lecturer's complete 176-question practice exam") + '</h2><p>' + ko(lang, "교수님이 준 118개 질문을 단일정답 118문항과 다중정답 58문항으로 만든 연습 Mock입니다. 원래 질문 순서대로 풀며 제한시간은 240분입니다. 보기·정답·해설은 비공식 연습용입니다.", "A practice Mock based on the lecturer's 118 supplied prompts: 118 single-answer questions followed by 58 select-all questions. Original question order, 240 minutes. Options, keys and explanations are unofficial study aids.") + '</p></div><div class="paiActions"><button type="button" class="paiButton" data-pai-mock="pai-full-practice-exam">' + ko(lang, "교수님 질문 Full Mock 176문항 시작", "Start the lecturer-question Full Mock (176)") + '</button></div></section>' +
      '<section class="paiPractice" style="background:linear-gradient(135deg,#f4f0ff,#eef8ff)"><div><span class="paiKicker">AI-GENERATED · LECTURE-BASED PREDICTIONS · NOT OFFICIAL</span><h2>' + ko(lang, "강의 기반 AI 추가 예측문제 169문항", "AI-generated lecture review Mock · 169 questions") + '</h2><p>' + ko(lang, "교수님 질문 118개가 직접 다루지 않은 강의 내용을 AI가 검토해 만든 별도의 예측문제입니다. Lecture 1–13 전체를 다루며, ★로 표시된 핵심 61문항을 포함합니다. 교수님 제공 문제나 공식 답안과는 별개입니다.", "A separate prediction Mock generated with AI from Lectures 1–13 to cover material not directly represented by the lecturer's 118 prompts. It includes 61 AI-marked priority questions. This is not an official lecturer-provided question set or answer key.") + '</p></div><div class="paiActions"><button type="button" class="paiButton" data-pai-mock="pai-ai-lecture-extra">' + ko(lang, "강의 기반 AI 추가 Mock 시작", "Start the AI-generated lecture Mock") + '</button></div></section>' +
      '<section class="paiSection"><div class="paiSectionHead"><div><span class="paiKicker">YOUR SECOND TURN · NEPTUN CODE Z</span><h2>' + ko(lang, "실제 시험은 30분 늦게 도착", "Arrive 30 minutes after the official start") + '</h2></div></div><div class="paiDates"><article><span>EXAM 1</span><h3>2026. 12. 18. 14:30</h3><p>' + ko(lang, "전체 14:00–15:30 · 신청 권장 마감 12/16 14:00", "Official slot 14:00–15:30 · safe registration deadline Dec 16, 14:00") + '</p></article><article><span>EXAM / RETAKE 2</span><h3>2027. 1. 15. 12:00</h3><p>' + ko(lang, "전체 11:30–13:00 · 신청 권장 마감 1/13 11:30", "Official slot 11:30–13:00 · safe registration deadline Jan 13, 11:30") + '</p></article><article><span>EXAM / RETAKE 3</span><h3>2027. 1. 29. 12:00</h3><p>' + ko(lang, "전체 11:30–13:00 · 신청 권장 마감 1/27 11:30", "Official slot 11:30–13:00 · safe registration deadline Jan 27, 11:30") + '</p></article></div><p class="paiFine">' + ko(lang, "Lovarda lab · 대면 객관식 · 차시당 약 30분 · 세 날짜 중 최대 두 번(본시험+재시험) 응시.", "Lovarda lab · in-person multiple choice · about 30 minutes per turn · at most two of three dates.") + '</p></section>' +
      '<section class="paiIntegrity"><span class="paiKicker">EXAM RULES</span><h2>' + ko(lang, "시험장에서는 오직 시험 창만", "Only the exam window during the real test") + '</h2><ul><li>' + ko(lang, "외부 도움·AI 사용 금지", "No external help or AI") + '</li><li>' + ko(lang, "브라우저 창 하나만 사용하고 바깥 클릭 금지", "One browser window; do not click outside it") + '</li><li>' + ko(lang, "USB 장치 사용 금지 · 부정행위 시 자동 과목 낙제", "No USB devices; cheating means automatic course failure") + '</li></ul></section>' +
      '<div class="paiDisclaimer"><b>' + ko(lang, "연습 자료 안내", "Practice-material notice") + '</b><p>' + ko(lang, "원본 PDF에는 보기와 정답이 없습니다. 이 사이트의 보기·정답·해설은 118개 원문 질문에 대응해 새로 작성한 학습용이며 교수님의 공식 답안이 아닙니다. 공식 강의 자료를 최종 기준으로 확인하세요.", "The supplied PDF has no choices or answer key. Choices, answers and explanations here were independently authored for all 118 prompts and are not official answers. Use the official lectures as the final source.") + '</p></div></div>';
    wire(host);
  }

  function about(lang) {
    return '<div class="cdSec"><h2 class="cdSecTitle">' + ko(lang, "이 과목에서 얻는 것", "What you will study") + '</h2><ul class="cdList">' +
      ["AI 역사와 철학, 핵심 탐색 알고리즘의 정의와 성질 구분", "BT1/BT2, graph search, A/A*/Ac, minimax와 진화 알고리즘 비교", "지도·비지도학습, 신경망, NLP, SVM, PCA까지 118개 원문 전체 복습", "30분 제한 모의고사와 오답 복습으로 실제 시험 시간 감각 익히기"].map(function (x) { return '<li><span class="cdCheck">✓</span><span>' + esc(x) + '</span></li>'; }).join("") + '</ul></div>' +
      '<div class="cdSec"><h2 class="cdSecTitle">' + ko(lang, "과정 소개", "About this course") + '</h2><p class="cdPara">' + ko(lang, "Principle of Artificial Intelligence 시험 대비 학습실입니다. 제공된 questions.pdf 118개 질문으로 단일정답 118문항과 다중정답 58문항의 Full Mock 1개, 그리고 주제별 6개 Task를 구성했습니다.", "A study room for Principle of Artificial Intelligence. The 118 supplied prompts are organised as one 176-question Full Mock and six topic tasks.") + '</p></div>' +
      '<div class="cdSec"><h2 class="cdSecTitle">' + ko(lang, "시험 정보", "Exam information") + '</h2><div class="cdInfoGrid">' +
      [["교수님 제공 질문", "118"], ["연습 세트", "8 sets"], ["Full Mock", "176 + 169 questions"], ["내 차시", "Z → 2nd turn"]].map(function (x) { return '<div class="cdInfoCard"><em>' + esc(x[0]) + '</em><b>' + esc(x[1]) + '</b></div>'; }).join("") + '</div><p class="cdPara" style="margin-top:14px">' + ko(lang, "12/18 14:00–15:30, 1/15·1/29 11:30–13:00 · 세 날짜 중 최대 두 번 응시 · Lovarda lab · Neptun 등록 필수. A–J는 1차시, K–Z는 2차시입니다. 마지막 강의와 퀴즈는 온라인입니다. 실제 합격 기준과 문항 수는 공지되지 않았습니다.", "Dec 18 14:00–15:30; Jan 15 and Jan 29 11:30–13:00 · at most two attempts · Lovarda lab · Neptun registration required. A–J are turn 1 and K–Z are turn 2. The last lecture and quiz are online. The official pass mark and question count were not supplied.") + '</p></div>' +
      '<div class="cdSec"><h2 class="cdSecTitle">' + ko(lang, "원문과 연습 문항의 차이", "Source prompts versus practice items") + '</h2><p class="cdPara">' + ko(lang, "PDF의 원문 질문 118개는 모두 포함했습니다. 다만 원본에는 선택지와 정답이 없으므로, 여기의 선택지·정답·해설은 별도로 작성한 연습용입니다. 공식 시험에 동일한 보기가 나온다는 뜻은 아닙니다.", "All 118 source prompts are included. Since the PDF contains no choices or answers, the choices, keys and explanations here are independently authored study aids; identical options are not promised for the real exam.") + '</p><p class="cdPara"><a href="https://ikelte.sharepoint.com/sites/PAI2026/Megosztott%20dokumentumok/General/questions.pdf" target="_blank" rel="noopener noreferrer">' + ko(lang, "교수님 예상 질문 PDF 열기 ↗", "Open the lecturer's anticipated questions PDF ↗") + '</a></p></div>';
  }

  function guide(lang) {
    var steps = ko(lang, ["AI in General 12문항부터 시작합니다.", "Search basics 22문항 → Graph search 26문항 → Games and evolutionary algorithms 19문항 순서로 풉니다.", "Supervised learning 20문항과 Text and unsupervised learning 19문항을 마무리합니다.", "마지막으로 단일정답 118문항과 다중정답 58문항이 이어진 Full Mock 176문항을 풉니다."], ["Start with the 12 AI in General questions.", "Continue with Search basics (22), Graph search (26), and Games/evolutionary algorithms (19).", "Finish Supervised learning (20) and Text/unsupervised learning (19).", "Finally, take the 176-question Full Mock: 118 single-answer questions followed by 58 select-all questions."]);
    return '<div class="cdSec"><p class="cdPara">' + ko(lang, "영어 원문 질문에 익숙해진 뒤 시간을 재고 푸는 순서를 권장합니다. 연습용 60%는 공식 합격선이 아닙니다.", "Learn the English prompts first, then practise under time pressure. The 60% practice target is not an official pass mark.") + '</p></div><div class="cdSec"><h2 class="cdSecTitle">' + ko(lang, "학습 순서", "Study order") + '</h2><ol class="cdList">' + steps.map(function (x, i) { return '<li><span class="cdStepNum">' + (i + 1) + '</span><span>' + esc(x) + '</span></li>'; }).join("") + '</ol></div>' +
      '<div class="cdSec"><h2 class="cdSecTitle">' + ko(lang, "빠른 이동", "Quick links") + '</h2><div class="cdQuickRow"><button class="btn sm cdQuickBtn" type="button" data-pai-nav="mocks">' + ko(lang, "Full Mock + 6개 Task", "Full Mock + 6 tasks") + '</button><button class="btn sm cdQuickBtn" type="button" data-pai-nav="overview">' + ko(lang, "학습 개요", "Study overview") + '</button></div></div>';
  }

  function wire(host) {
    if (!host || !host.querySelectorAll) return;
    host.querySelectorAll("[data-pai-mock]").forEach(function (b) { b.onclick = function () { window.__app.startMock(b.getAttribute("data-pai-mock")); }; });
    host.querySelectorAll("[data-pai-nav]").forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute("data-pai-nav");
        if (v === "calendar") { window.__app.setCourseTab("calendar"); }
        else if (v === "all") { window.__app.setCourseSection("all"); overview(host, window.LANG || "ko"); }
        else { window.__app.go(v); }
      };
    });
  }

  window.__PAICourseUI = { render: overview, about: about, guide: guide, wire: wire };
})();
