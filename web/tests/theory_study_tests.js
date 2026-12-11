/* Public Theory Study route and animation integration checks. Run: node web/tests/theory_study_tests.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ROOT = path.join(__dirname, "..");
const site = path.join(ROOT, "site");
let pass = 0, fail = 0;
function ok(name, condition, detail) {
  if (condition) { pass++; console.log("PASS  " + name); }
  else { fail++; console.error("FAIL  " + name + (detail === undefined ? "" : " -> " + JSON.stringify(detail))); }
}
const context = {
  window: {},
  console,
  Set,
  Math,
  Number,
  String,
  clearInterval: function () {},
  setInterval: function () { return 1; }
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(site, "theory_study.js"), "utf8"), context);
const api = context.window.__TheoryStudy;
ok("공개 학습 API 노출", !!api);
ok("AI/Data Science/Deep Learning/Mathematics/Python 5개 카테고리", api.categories.map(c => c.id).join(",") === "ai,data-science,deep-learning,mathematics,python");
const cards = api.sectionHtml("ko");
ok("홈 섹션 제목과 열람 안내", cards.includes("Theory Study") && cards.includes("로그인 없이 열람"));
ok("홈에 다섯 개 카테고리 카드", (cards.match(/data-theory-category=/g) || []).length === 5);
const host = { innerHTML: "", querySelectorAll: function () { return []; } };
api.render(host, "ai", "en");
ok("AI 공개 페이지 intro와 Lesson 1", host.innerHTML.includes("BASIC AI") && host.innerHTML.includes("Artificial Intelligence") && host.innerHTML.includes("LESSON 1") && host.innerHTML.includes("Search Algorithms"));
ok("Lesson 1은 기본 접힘", host.innerHTML.includes('<details class="theoryLesson"><summary'));
ok("Lesson 1 닫힌 뒤 Lesson 2 시작", host.innerHTML.indexOf("</p></div></details><details class=\"theoryLesson transformerLesson\"") !== -1);
ok("Transformer Lesson 2와 세 변형", host.innerHTML.includes('LESSON 2') && host.innerHTML.includes('Decoder-only') && host.innerHTML.includes('Encoder-only') && host.innerHTML.includes('Encoder-decoder'));
ok("Transformer 비교표와 시험 기억법", host.innerHTML.includes("Typical use") && host.innerHTML.includes("EXAM SHORTCUT") && host.innerHTML.includes("No masking"));
ok("Lesson 2도 기본 접힘", host.innerHTML.includes('<details class="theoryLesson transformerLesson"><summary'));
ok("Unsupervised Lesson 3의 네 과제", host.innerHTML.includes("LESSON 3") && ["Clustering", "Autoencoder", "Denoising autoencoder", "Sample generation"].every(name => host.innerHTML.includes(name)));
ok("Unsupervised 상호작용 컨트롤 4종", ["usCluster", "usCodeSize", "usNoise", "usScale"].every(id => host.innerHTML.includes('id="' + id + '"')));
ok("Lesson 3도 기본 접힘", host.innerHTML.includes('<details class="theoryLesson unsupervisedLesson"><summary'));
ok("Basic AI에는 DND Lesson이 없음", !host.innerHTML.includes("DND Semester Summary"));
const dndSummary = api.dndSummaryHtml("en");
ok("DND About 요약의 세 영역", dndSummary.includes("Deep Network Development Semester Summary") && dndSummary.includes("Theory 1") && dndSummary.includes("Theory 2") && dndSummary.includes("Practice"));
ok("DND Summary 닫는 태그가 ABOUT 구조를 유지", dndSummary.endsWith("</p></section>") && !dndSummary.includes("</details>"));
ok("DND Summary 핵심 주제 포함", dndSummary.includes("BatchNorm") && dndSummary.includes("backpropagation") && dndSummary.includes("NumPy and PyTorch"));
ok("RLHF Lesson 4의 네 단계", host.innerHTML.includes("LESSON 4") && ["Pre-training", "Supervised fine-tuning", "Train the critic / reward model", "RL fine-tuning"].every(name => host.innerHTML.includes(name)));
ok("RLHF 근사 수치와 한 줄 요약", host.innerHTML.includes("~400B tokens") && host.innerHTML.includes("ONE-LINE SUMMARY") && host.innerHTML.includes("All quantities are approximate"));
ok("DND Summary 한국어 번역", api.dndSummaryHtml("ko").includes("전체 흐름") && api.dndSummaryHtml("ko").includes("계산 그래프와 역전파") && api.dndSummaryHtml("ko").includes("NumPy와 PyTorch"));
const koHost = { innerHTML: "", querySelectorAll: function () { return []; } };
api.render(koHost, "ai", "ko");
ok("RLHF 한국어 번역", koHost.innerHTML.includes("사람 피드백") && koHost.innerHTML.includes("심판 모델") && koHost.innerHTML.includes("0단계에서 지식"));
ok("RLHF가 Basic AI Lesson 4로 정렬", host.innerHTML.includes("LESSON 4</span>") && host.innerHTML.includes("RLHF · Training"));
ok("탐색 알고리즘 7개 패널", ["BFS", "DFS", "Backtracking", "Dijkstra", "A*", "Hill climbing", "Minimax"].every(name => host.innerHTML.includes(name)));
ok("BFS·DFS 풀네임 표시", host.innerHTML.includes("Breadth-First Search") && host.innerHTML.includes("Depth-First Search"));
ok("애니메이션 7개 canvas", (host.innerHTML.match(/data-theory-canvas=/g) || []).length === 7);
api.render(host, "mathematics", "ko");
ok("준비 중 카테고리 페이지", host.innerHTML.includes("Mathematics") && host.innerHTML.includes("곧 더 많은 개념 강의"));
const dataScienceHost = { innerHTML: "", querySelectorAll: function () { return []; } };
api.render(dataScienceHost, "data-science", "en");
ok("Data Science 원문 Part 1·2 토글", dataScienceHost.innerHTML.includes("BIG DATA Analysis (1)") && dataScienceHost.innerHTML.includes("BIG DATA Analysis (2)"));
ok("Data Science 홈 설명과 상태가 실제 콘텐츠 반영", cards.includes("회귀·분류·앙상블·신경망 원문 정리") && cards.includes("Part 1 · Part 2"));
ok("AI 느낌의 Public 배지 제거", !cards.includes("●") && cards.includes("학습 자료") && !cards.includes(">Public<"));
ok("Data Science 영어 원문 경로", dataScienceHost.innerHTML.includes("part-1-en.html") && dataScienceHost.innerHTML.includes("part-2-en.html"));
ok("Data Science 자연 스크롤·새 탭 열기", dataScienceHost.innerHTML.includes("Open document in new tab") && dataScienceHost.innerHTML.includes("Scroll naturally with the page"));
const dataScienceKo = { innerHTML: "", querySelectorAll: function () { return []; } };
api.render(dataScienceKo, "data-science", "ko");
ok("Data Science 한국어 원문 경로", dataScienceKo.innerHTML.includes("part-1-ko.html") && dataScienceKo.innerHTML.includes("part-2-ko.html"));
const deepLearningHost = { innerHTML: "", querySelector: function () { return null; }, querySelectorAll: function () { return []; } };
api.render(deepLearningHost, "deep-learning", "ko");
ok("Deep Learning 공개 페이지 한국어 원문 연결", deepLearningHost.innerHTML.includes("DEEP LEARNING · OPEN NOTES") && deepLearningHost.innerHTML.includes("dnd-1-2.md"));
api.render(deepLearningHost, "deep-learning", "en");
ok("Deep Learning 공개 페이지 영어 번역 연결", deepLearningHost.innerHTML.includes("dnd-1-2-en.md") && deepLearningHost.innerHTML.includes("Open original Markdown"));
ok("Deep Learning 인터랙티브 애니메이션은 개별 토글 내부에서 지연 로드", !deepLearningHost.innerHTML.includes("data-deep-animation-src"));
const deepSource = fs.readFileSync(path.join(site, "theory", "deep-learning", "dnd-1-2.md"), "utf8");
const parsedDeep = api.parseDeepLearningMarkdown(deepSource);
ok("Deep Learning 원문 세부 토픽 분해", parsedDeep.notes.length === 34 && parsedDeep.notes.some(n => n.title.includes("CNN")));
const deepHtml = api.deepLearningNotesHtml(parsedDeep, "ko");
ok("Deep Learning 토글과 단일 열 grid 생성", (deepHtml.match(/deepLearningNote\"><summary/g) || []).length >= 24 && deepHtml.includes("deepLearningGrid"));
ok("Deep Learning Part 1·2·3과 수식 보존", deepHtml.includes("Part 1") && deepHtml.includes("Part 2") && deepHtml.includes("Part 3") && deepHtml.includes("$h_") && deepHtml.includes("$"));
ok("Deep Learning 원문의 표 변환", deepHtml.includes("deepLearningTableWrap") && deepHtml.includes("평균제곱오차"));
const deepEnglishSource = fs.readFileSync(path.join(site, "theory", "deep-learning", "dnd-1-2-en.md"), "utf8");
const parsedDeepEnglish = api.parseDeepLearningMarkdown(deepEnglishSource);
ok("Deep Learning 영어 번역 구조 보존", parsedDeepEnglish.notes.length === parsedDeep.notes.length &&
  deepEnglishSource.includes("## [Group 1-A]") && deepEnglishSource.includes("## [Group 2-A]"));
const deepEnglishHtml = api.deepLearningNotesHtml(parsedDeepEnglish, "en");
ok("Deep Learning 영어 화면에 한국어 라벨 없음", deepEnglishHtml.includes("Final checklist") &&
  deepEnglishHtml.includes("Final trap-checking checklist") && !/[가-힣]/.test(deepEnglishHtml));
ok("Deep Learning 모든 토글에 알맞은 애니메이션 연결", (deepEnglishHtml.match(/data-deep-note-animation-src=/g) || []).length === 34 &&
  deepEnglishHtml.includes("?demo=taskmatch,msebce") && deepEnglishHtml.includes("?demo=g_learn,g_train"));
const animatedSource = fs.readFileSync(path.join(site, "theory", "deep-learning", "DND_theory_animated.html"), "utf8");
ok("Deep Learning 애니메이션 46개 데모 보존", (animatedSource.match(/data-d="/g) || []).length === 46 &&
  animatedSource.includes("document.querySelectorAll('.demo')") && animatedSource.includes("requestAnimationFrame") &&
  animatedSource.includes("requestedDemos") && animatedSource.includes("URLSearchParams"));
const html = fs.readFileSync(path.join(site, "index.html"), "utf8");
ok("첫 방문 기본 언어는 영어", /return "en";\s*\/\* 기본 언어 = 영어/.test(html));
ok("잘못된 한국어 기본값 적용 사용자 복구", html.includes('ko-default-20261211') && html.includes('localStorage.setItem("dnd_tt1_lang", "en")'));
ok("CSS와 JS가 index에 연결", html.includes('href="theory_study.css?v=20261211-deep-learning-inline-animations"') && html.includes('src="theory_study.js?v=20261211-deep-learning-inline-animations"'));
ok("Big Data 원본 4개 파일 보존", [["part-1-en.html", "BIG_DATA_분석-1_EN.html"], ["part-2-en.html", "BIG_DATA_분석-2_EN.html"], ["part-1-ko.html", "BIG_DATA_분석-1_KO.html"], ["part-2-ko.html", "BIG_DATA_분석-2_KO.html"]].every(pair => {
  const copied = fs.readFileSync(path.join(site, "theory", "big-data", pair[0]));
  const original = fs.readFileSync(path.join("C:", "Users", "ktrau", "Downloads", pair[1]));
  return copied.equals(original);
}));
ok("AI 카드는 전용 이미지 사용", fs.readFileSync(path.join(site, "theory_study.js"), "utf8").includes("assets/courses/ai_theory.png") && fs.existsSync(path.join(site, "assets", "courses", "ai_theory.png")));
ok("Data Science 카드는 전용 이미지 사용", fs.readFileSync(path.join(site, "theory_study.js"), "utf8").includes("assets/courses/data_science_theory.png") && fs.existsSync(path.join(site, "assets", "courses", "data_science_theory.png")));
ok("Deep Learning 카드는 기존 DND 이미지 사용", cards.includes("deep-learning") && cards.includes("assets/courses/dnd.jpg") && fs.existsSync(path.join(site, "assets", "courses", "dnd.jpg")));
ok("Python 카드는 상단 크롭 전용 이미지 사용", cards.includes("python_theory.png") && cards.includes("object-position:left top") && fs.existsSync(path.join(site, "assets", "courses", "python_theory.png")));
ok("Mathematics 카드는 전용 이미지 사용", cards.includes("mathematics_theory.png") && fs.existsSync(path.join(site, "assets", "courses", "mathematics_theory.png")));
ok("홈 라이브러리에 공개 섹션 삽입", html.includes("window.__TheoryStudy.sectionHtml(LANG)"));
ok("로그인 안내 문구 자리에 공개 섹션 배치", !html.includes('(locked() ? \'<div class="libHint">'));
ok("로그인 게이트에서 theory 경로 허용", html.includes('locked() && hv !== "theory"') && html.includes('v !== "library" && v !== "theory"'));
ok("공개 학습 해시 라우팅", html.includes('h.indexOf("theory/") === 0') && html.includes('"theory/" + (THEORY_CATEGORY || "ai")'));
ok("로그아웃 후 공개 theory 유지", html.includes('VIEW !== "library" && VIEW !== "theory"'));
const appMatch = html.match(/<script id="app-logic">([\s\S]*?)<\/script>\s*<div id="syncHost"/);
ok("인라인 app JavaScript 문법", (() => { try { new Function(appMatch && appMatch[1]); return true; } catch (e) { console.error(e.message); return false; } })());
ok("Lecture 예상문제는 Lecture 7부터 오름차순", html.includes("lectureOf(a) - lectureOf(b)") && html.indexOf("lectureOf(a) - lectureOf(b)") < html.indexOf("theory2LecturePanel"));
ok("DND ABOUT에 학기 요약 연결", html.includes('c.id === "dnd" && window.__TheoryStudy') && html.includes("window.__TheoryStudy.dndSummaryHtml(LANG)"));
ok("MTAI 과목 전용 이미지 연결", html.includes('id: "mtai"') && html.includes('image: "assets/courses/mtai.png"') && fs.existsSync(path.join(site, "assets", "courses", "mtai.png")));
console.log("\nTHEORY TEST SUMMARY: " + pass + " PASS / " + fail + " FAIL");
process.exitCode = fail ? 1 : 0;
