/* Public, concept-first study material. It intentionally has no exam-data or sign-in dependency. */
(function () {
  "use strict";
  var timer = null;
  var categories = [
    { id: "ai", icon: "AI", className: "ai", image: "assets/courses/ai_theory.png", title: "Artificial Intelligence", ko: "인공지능",
      desc: { ko: "탐색, 에이전트, 학습의 핵심 개념", en: "Core ideas in search, agents, and learning" }, ready: true },
    { id: "data-science", icon: "DS", className: "data", image: "assets/courses/data_science_theory.png", title: "Data Science", ko: "데이터 과학",
      desc: { ko: "회귀·분류·앙상블·신경망 원문 정리", en: "Regression, classification, ensembles, and neural networks" }, ready: true },
    { id: "deep-learning", icon: "DL", className: "deep", image: "assets/courses/dnd.jpg", title: "Deep Learning", ko: "딥러닝",
      desc: { ko: "기초 모델부터 CNN·Transformer까지 통합 이론", en: "A connected guide from core models to CNNs and Transformers" }, ready: true },
    { id: "mathematics", icon: "∑", className: "math", image: "assets/courses/mathematics_theory.png", title: "Mathematics", ko: "수학",
      desc: { ko: "AI와 컴퓨팅에 필요한 수학 개념", en: "Mathematical ideas behind AI and computing" } },
    { id: "python", icon: "Py", className: "python", image: "assets/courses/python_theory.png", title: "Python", ko: "파이썬",
      desc: { ko: "알고리즘 구현을 위한 파이썬 기초", en: "Python foundations for algorithmic thinking" } }
  ];
  function local(lang, ko, en) { return lang === "en" ? en : ko; }
  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function sectionHtml(lang) {
    return '<section class="theorySection" aria-labelledby="theoryStudyTitle">' +
      '<div class="theorySectionHead"><div><h2 id="theoryStudyTitle">Theory Study</h2><p>' +
      esc(local(lang, "로그인 없이 읽고 배우는 개념 학습 자료", "Concept lessons you can study without signing in")) +
      '</p></div><span class="theoryPublic">' + esc(local(lang, "로그인 없이 열람", "Open access")) + '</span></div>' +
      '<div class="theoryGrid">' + categories.map(function (cat) {
        return '<button class="libCard theoryCard ' + cat.className + '" type="button" data-theory-category="' + cat.id + '">' +
          '<div class="libCover theoryCover"><img class="libCoverImg" src="' + esc(cat.image) + '" alt="" loading="lazy"' +
          (cat.id === "python" ? ' style="object-position:left top"' : "") + '></div>' +
          '<div class="libBody"><div class="libTitle">' + esc(cat.title) + '</div>' +
          '<div class="libSub">' + esc(cat.desc[lang] || cat.desc.ko) + '</div>' +
          '<div class="libFoot"><span>' + (cat.id === "ai" ? "Basic AI" : cat.id === "data-science" ? "Part 1 · Part 2" : cat.id === "deep-learning" ? "Foundations · Architectures" : esc(local(lang, "준비 중", "Coming soon"))) +
          '</span>' + (cat.ready ? '<span class="theoryPublicMini">' + esc(local(lang, "학습 자료", "Study notes")) + '</span>' : "") +
          '</div></div></button>';
      }).join("") + '</div></section>';
  }
  function pageHeader(lang) {
    return '<div class="theoryPage"><button class="theoryBack" type="button" data-theory-back="1">← ' +
      esc(local(lang, "학습 홈으로", "Back to study home")) + '</button>';
  }
  function searchAnimationHtml(lang) {
    var panels = [
      ["BFS", "Breadth-First Search", "가까운 곳부터", "Closest first"],
      ["DFS", "Depth-First Search", "깊은 곳부터", "Deepest first"],
      ["Backtracking", "Backtracking Search", "막히면 되돌아가기", "Undo dead ends"],
      ["UCS", "Uniform-Cost Search (Dijkstra)", "비용 싼 곳부터", "Lowest cost first"],
      ["A*", "A* Search", "비용 + 남은 거리", "Cost + remaining distance"],
      ["Hill climbing", "Hill Climbing Search", "더 높은 이웃으로만", "Only move higher"],
      ["Minimax", "Minimax Search", "상대도 최선을 둔다", "Assume an optimal opponent"]
    ];
    var cards = panels.map(function (item, i) {
      return '<article class="searchPanel"><span class="searchShort">' + item[0] + '</span><h3>' + item[1] + '</h3><p>' +
        esc(local(lang, item[2], item[3])) + '</p><canvas data-theory-canvas="' + i + '" width="312" height="208"></canvas></article>';
    }).join("");
    var legend = [
      ["#7F77DD", "Explored"], ["#5DCAA5", "Frontier"], ["#D85A30", "Path / choice"],
      ["#B4B2A9", "Dead end"], ["#FAC775", "Mud (cost 5)"], ["#5F5E5A", "Wall"], ["#3C3489", "Start / goal"]
    ].map(function (item) {
      return '<div><i style="background:' + item[0] + '"></i>' + item[1] + '</div>';
    }).join("");
    return '<details class="theoryLesson"><summary class="theoryLessonSummary"><span class="theoryLessonNo">LESSON 1</span>' +
      '<span class="theoryLessonTitle"><b>Search Algorithms</b><small>' +
      esc(local(lang, "같은 미로를 서로 다른 7가지 방법으로 탐색하기", "Compare how seven algorithms search the same maze")) +
      '</small></span><span class="theoryLessonToggle" aria-hidden="true"></span></summary><div class="theoryLessonBody">' +
      '<div class="searchGrid">' + cards + '<div class="searchPanel searchLegend">' + legend + '</div></div>' +
      '<p class="theoryTakeaway">' + esc(local(lang,
        "BFS는 가장 얕은 상태부터, DFS는 가장 최근 상태부터, UCS는 누적 비용이 가장 낮은 상태부터 확장합니다. A*는 누적 비용과 휴리스틱을 더하고, Backtracking은 실패한 선택을 되돌립니다. Hill climbing은 지역 최적점에 갇힐 수 있고, Minimax는 상대도 최선의 수를 둔다고 가정합니다.",
        "BFS expands the shallowest state, DFS the newest state, and UCS the lowest-cost state. A* adds a heuristic to path cost, while Backtracking undoes failed choices. Hill climbing can get trapped at a local maximum, and Minimax assumes an optimal opponent.")) +
      '</p></div></details>';
  }
  function transformerLessonHtml(lang) {
    var variants = [
      {
        number: "01",
        title: "Decoder-only",
        mask: "Unidirectional masking",
        pretrain: "Next-token prediction",
        use: "Sequential text prediction and generation",
        detail: "Each token can attend only to tokens before it. The model learns to predict the next token from the preceding context—for example, predicting “rouge” after “le, feu, est”."
      },
      {
        number: "02",
        title: "Encoder-only",
        mask: "No masking",
        pretrain: "Denoising + consecutive-sentence classification",
        use: "Fine-tuning for N → 1 and N → N language tasks",
        detail: "The model reads the sentence bidirectionally. It can restore masked tokens and decide whether two text sequences are consecutive."
      },
      {
        number: "03",
        title: "Encoder-decoder",
        mask: "Unidirectional decoder",
        pretrain: "Varies by task and model",
        use: "M → N tasks such as machine translation",
        detail: "The encoder reads the source language on the left, while the decoder generates the target language on the right."
      }
    ];
    var cards = variants.map(function (variant) {
      return '<article class="transformerVariant"><span>' + variant.number + '</span><h3>' + variant.title + '</h3>' +
        '<dl><div><dt>Masking</dt><dd>' + variant.mask + '</dd></div><div><dt>Pre-training</dt><dd>' +
        variant.pretrain + '</dd></div><div><dt>Use</dt><dd>' + variant.use + '</dd></div></dl><p>' +
        variant.detail + '</p></article>';
    }).join("");
    return '<details class="theoryLesson transformerLesson"><summary class="theoryLessonSummary"><span class="theoryLessonNo">LESSON 2</span>' +
      '<span class="theoryLessonTitle"><b>Transformers</b><small>' +
      esc(local(lang, "디코더·인코더·인코더-디코더 세 변형 비교하기", "Compare decoder-only, encoder-only, and encoder-decoder models")) +
      '</small></span><span class="theoryLessonToggle" aria-hidden="true"></span></summary>' +
      '<div class="theoryLessonBody"><p class="transformerLead">' +
      'The Transformer was introduced in 2017. Its three common variants differ in masking, pre-training objective, and application.' +
      '</p><div class="transformerGrid">' + cards + '</div>' +
      '<div class="transformerTableWrap"><table class="transformerTable"><thead><tr><th>Variant</th><th>Masking</th><th>Pre-training</th><th>Typical use</th></tr></thead><tbody>' +
      '<tr><td>Decoder-only</td><td>Unidirectional</td><td>Next-token prediction</td><td>Text generation</td></tr>' +
      '<tr><td>Encoder-only</td><td>None</td><td>Denoising; consecutive-sentence classification</td><td>N → 1 / N → N fine-tuning</td></tr>' +
      '<tr><td>Encoder-decoder</td><td>Unidirectional decoder</td><td>Task/model dependent</td><td>M → N; translation</td></tr>' +
      '</tbody></table></div><div class="transformerMemory"><span>EXAM SHORTCUT</span><p><b>Generation</b> = decoder-only &nbsp;·&nbsp; <b>No masking</b> = encoder-only &nbsp;·&nbsp; <b>Translation</b> = encoder-decoder</p><small>In short: decoder-only generates with a unidirectional mask; encoder-only uses no mask and is fine-tuned for varied language tasks; encoder-decoder handles M → N tasks such as translation.</small></div></div></details>';
  }
  function unsupervisedLessonHtml(lang) {
    var ko = lang === "ko";
    var words = {
      intro: ko
        ? "라벨 없이 데이터 구조를 찾아 네 가지 서로 다른 과제를 수행합니다. 아래 슬라이더와 버튼을 직접 움직여 보세요."
        : "Without labels, the model discovers structure in data through four different tasks. Move each slider or button to explore the behavior.",
      iteration: ko ? "반복" : "iteration",
      code: ko ? "코드 크기 k" : "code size k",
      next: ko ? "다음 숫자" : "next digit",
      noise: ko ? "노이즈" : "noise",
      draw: ko ? "새 샘플 생성" : "draw new samples",
      real: ko ? "학습 숫자" : "training digits",
      generated: ko ? "생성 숫자" : "generated digits"
    };
    function task(title, taskEn, taskKo, body) {
      return '<article class="unsupervisedTask"><div class="unsupervisedTaskHead"><span>INTERACTIVE</span><h3>' +
        title + '</h3></div><p class="unsupervisedTaskText">' + esc(ko ? taskKo : taskEn) + '</p>' + body + '</article>';
    }
    return '<details class="theoryLesson unsupervisedLesson"><summary class="theoryLessonSummary"><span class="theoryLessonNo">LESSON 3</span>' +
      '<span class="theoryLessonTitle"><b>Unsupervised Learning</b><small>' + esc(ko
        ? "Clustering, compression, denoising, sample generation"
        : "Clustering, compression, denoising, sample generation") + '</small></span>' +
      '<span class="theoryLessonToggle" aria-hidden="true"></span></summary><div class="theoryLessonBody">' +
      '<p class="transformerLead">' + words.intro + '</p><div class="unsupervisedGrid">' +
      task("1. Clustering",
        "Assign the same label to similar points. Watch k-means move three centers and refine the cluster assignments.",
        "비슷한 점에는 같은 라벨을 붙입니다. k-means가 세 중심을 이동하며 클러스터를 정리하는 과정을 확인하세요.",
        '<div class="unsupervisedCanvasWrap"><canvas id="usCluster" width="380" height="260"></canvas></div>' +
        '<div class="unsupervisedControl"><label for="usIteration">' + words.iteration + '</label><input id="usIteration" type="range" min="0" max="6" value="0"><output id="usIterationValue">0</output></div>' +
        '<p class="unsupervisedNote" id="usClusterNote"></p>') +
      task("2. Autoencoder",
        "Compress x into a smaller code z (k < n), then reconstruct the closest possible x̂.",
        "x를 더 작은 코드 z(k &lt; n)로 압축한 뒤 가능한 한 원본에 가깝게 x̂를 복원합니다.",
        '<div class="digitFlow"><figure><canvas class="digitCanvas" id="usAutoInput" width="8" height="8"></canvas><figcaption>x</figcaption></figure>' +
        '<span>→</span><div class="codeBars" id="usAutoCode"></div><span>→</span>' +
        '<figure><canvas class="digitCanvas" id="usAutoOutput" width="8" height="8"></canvas><figcaption>x̂</figcaption></figure></div>' +
        '<div class="unsupervisedControl"><label for="usCodeSize">' + words.code + '</label><input id="usCodeSize" type="range" min="1" max="20" value="8"><output id="usCodeValue">8</output><button class="unsupervisedButton" id="usAutoNext" type="button">' + words.next + '</button></div>' +
        '<p class="unsupervisedNote" id="usAutoNote"></p>') +
      task("3. Denoising autoencoder",
        "The noisy x′ is the input, while the clean original x is the reconstruction target.",
        "노이즈가 섞인 x′가 입력이고, 깨끗한 원본 x가 복원 목표입니다.",
        '<div class="digitFlow three"><figure><canvas class="digitCanvas" id="usDenoiseClean" width="8" height="8"></canvas><figcaption>x · clean</figcaption></figure>' +
        '<span>→</span><figure><canvas class="digitCanvas" id="usDenoiseNoisy" width="8" height="8"></canvas><figcaption>x′ · noisy</figcaption></figure>' +
        '<span>→</span><figure><canvas class="digitCanvas" id="usDenoiseOutput" width="8" height="8"></canvas><figcaption>x̂ · output</figcaption></figure></div>' +
        '<div class="unsupervisedControl"><label for="usNoise">' + words.noise + '</label><input id="usNoise" type="range" min="0" max="100" value="40"><output id="usNoiseValue">0.40</output><button class="unsupervisedButton" id="usDenoiseNext" type="button">' + words.next + '</button></div>' +
        '<p class="unsupervisedNote" id="usDenoiseNote"></p>') +
      task("4. Sample generation",
        "Learn the training distribution, then draw new samples that resemble it. Larger s values move farther from typical data.",
        "학습 데이터의 분포를 배운 뒤 비슷한 새 샘플을 생성합니다. s가 커질수록 전형적인 데이터에서 멀어집니다.",
        '<div class="sampleRows"><div><span>' + words.real + '</span><div class="sampleStrip" id="usRealSamples"></div></div><div><span>' +
        words.generated + '</span><div class="sampleStrip" id="usGeneratedSamples"></div></div></div>' +
        '<div class="unsupervisedControl"><label for="usScale">s</label><input id="usScale" type="range" min="0" max="35" value="10"><output id="usScaleValue">1.0</output><button class="unsupervisedButton" id="usGenerate" type="button">' + words.draw + '</button></div>' +
        '<p class="unsupervisedNote">' + (ko
          ? "s가 0이면 평균 숫자, 1이면 전형적인 숫자, 3 이상이면 가능성 낮은 이상한 그림이 나타납니다."
          : "At s = 0, draw the average digit; at s = 1, typical digits; above 3, increasingly unlikely and distorted samples.") + '</p>') +
      '</div><div class="unsupervisedSummary"><b>One concept, four objectives.</b> ' +
        esc(ko
          ? "Clustering은 그룹화, autoencoder는 압축, denoising은 깨끗한 신호 복원, generation은 분포에서 새 표본 추출입니다."
          : "Clustering groups examples; autoencoders compress; denoising restores a clean signal; generation samples new points from a learned distribution.") +
      '</div></div></details>';
  }
  function dndSummaryLessonHtml(lang) {
    var ko = lang === "ko";
    var sections = [
      {
        number: "01",
        title: "Theory 1",
        en: [
          "Main supervised-learning tasks: regression and classification",
          "Hypothesis function, parameters, loss function, and gradient descent",
          "Linear and logistic regression (artificial neuron)",
          "Fully connected neural layers and MLP architectures",
          "Overfitting and its management",
          "Computational graphs and backpropagation for efficient gradients in neural networks"
        ],
        ko: [
          "지도학습의 주요 과제: 회귀와 분류",
          "가설 함수, 파라미터, 손실 함수와 경사 하강법",
          "선형 회귀와 로지스틱 회귀(인공 뉴런)",
          "완전연결 신경망 층과 MLP 구조",
          "과적합과 이를 다루는 방법",
          "복잡한 신경망의 효율적인 그래디언트 계산을 위한 계산 그래프와 역전파"
        ]
      },
      {
        number: "02",
        title: "Theory 2",
        en: [
          "Convolution and pooling layers; convolutional neural networks",
          "Transfer learning, pre-training, and fine-tuning",
          "Gradient instability in deep networks: BatchNorm and residual networks",
          "Sequence processing with recurrent and attention-based networks",
          "Transformer networks and their components",
          "The goal of unsupervised learning and autoencoder neural networks"
        ],
        ko: [
          "합성곱·풀링 층과 합성곱 신경망",
          "전이학습, 사전학습, 미세조정",
          "심층 신경망의 기울기 불안정 문제와 BatchNorm·잔차 연결",
          "순환·어텐션 기반 신경망을 이용한 시퀀스 처리",
          "트랜스포머 네트워크와 구성 요소",
          "비지도학습의 목표와 오토인코더 신경망"
        ]
      },
      {
        number: "03",
        title: "Practice",
        en: [
          "Array programming with NumPy and PyTorch",
          "Software for implementing neural networks: PyTorch"
        ],
        ko: [
          "NumPy와 PyTorch를 이용한 배열 프로그래밍",
          "신경망 구현 소프트웨어: PyTorch"
        ]
      }
    ];
    return '<section class="dndSemesterSummary">' +
      '<div class="dndSummaryHeading"><span>SEMESTER SUMMARY</span><h2>' + esc(ko
        ? "Deep Network Development 전체 흐름"
        : "Deep Network Development Semester Summary") + '</h2></div>' +
      '<div class="dndSummaryIntro">' + esc(ko
        ? "DND 수업이 어떤 순서로 쌓이는지 한 번에 보는 학기 요약입니다."
        : "A compact semester map showing how the DND course builds from foundations to deep models and implementation.") +
      '</div><div class="dndSummaryGrid">' + sections.map(function (section) {
        var items = section[ko ? "ko" : "en"].map(function (item) {
          return '<li><span aria-hidden="true">✓</span><span>' + esc(item) + '</span></li>';
        }).join("");
        return '<article class="dndSummaryCard"><span class="dndSummaryNo">' + section.number + '</span><h3>' +
          section.title + '</h3><ul>' + items + '</ul></article>';
      }).join("") + '</div><p class="dndSummaryFoot">' + esc(ko
        ? "학습 흐름: 기본 회귀·분류 → 심층 신경망과 트랜스포머 → NumPy/PyTorch 구현"
        : "Study path: regression and classification → deep networks and Transformers → NumPy/PyTorch implementation") +
      '</p></section>';
  }
  function rlhfLessonHtml(lang) {
    var ko = lang === "ko";
    var steps = [
      {
        number: "00",
        title: "Pre-training",
        kind: ko ? "비지도" : "Unsupervised",
        what: ko ? "방대한 텍스트에서 다음 토큰을 예측해 지식을 축적합니다." : "Build knowledge by predicting the next token from massive amounts of text.",
        data: ko ? "약 4천억 토큰" : "~400B tokens",
        label: ko ? "없음 — 텍스트 자체에서 다음 토큰이 정답이 됩니다." : "None — the next token is the target.",
        note: ko ? "많이 알지만 아직 질문에 답하는 사용 방식을 배우지 않았습니다." : "It knows a great deal, but does not yet know how to answer an instruction."
      },
      {
        number: "01",
        title: "Supervised fine-tuning",
        kind: ko ? "지도" : "Supervised",
        what: ko ? "질문에 계속 쓰지 말고 실제 답변을 하도록 최소한으로 조정합니다." : "Minimally adapt the model so that an instruction receives a direct answer instead of mere continuation.",
        data: ko ? "질문-답변 약 1만 쌍" : "~10K prompt-answer pairs",
        label: ko ? "사람이 직접 작성한 답변" : "Answers written by humans",
        note: ko ? "여기서는 사람이 만든 질문-답변 쌍을 사용하므로 지도 학습입니다." : "This is supervised learning because people provide the desired prompt-answer pairs."
      },
      {
        number: "02",
        title: "Train the critic / reward model",
        kind: ko ? "사람 피드백" : "Human feedback",
        what: ko ? "여러 후보 답변 중 어느 답이 더 좋은지 순위를 매기는 별도의 심판 모델을 학습합니다." : "Train a separate critic that ranks candidate answers by how well they satisfy human preferences.",
        data: ko ? "질문 약 3~4만개, 평가된 답변 약 10만개" : "~30–40K prompts and ~100K ranked answers",
        label: ko ? "사람이 매긴 순위와 평가" : "Human rankings and evaluations",
        note: ko ? "Step 2에서 학습하는 것은 ChatGPT 자체가 아니라 답에 점수를 주는 reward model입니다." : "Step 2 trains a separate reward model—not the main ChatGPT model."
      },
      {
        number: "03",
        title: "RL fine-tuning",
        kind: ko ? "강화학습" : "Reinforcement learning",
        what: ko ? "언어 모델의 답변에 심판 모델이 점수를 주고, 더 높은 점수 방향으로 조금씩 조정합니다." : "The language model generates an answer, the critic scores it, and RL nudges the model toward higher-scoring answers.",
        data: ko ? "새 프롬프트와 생성 답변" : "New prompts and generated answers",
        label: ko ? "심판 모델의 reward 점수" : "Reward scores from the critic",
        note: ko ? "사람이 매번 평가할 필요 없이, 사람 평가를 흉내 내는 심판을 사용합니다." : "The critic replaces repeated human scoring by approximating the preference signal."
      }
    ];
    var cards = steps.map(function (step) {
      return '<article class="rlhfStep"><div class="rlhfStepTop"><span>STEP ' + step.number + '</span><em>' + esc(step.kind) +
        '</em></div><h3>' + esc(step.title) + '</h3><p>' + esc(step.what) + '</p><dl><div><dt>' +
        (ko ? "데이터" : "Data") + '</dt><dd>' + esc(step.data) + '</dd></div><div><dt>' + (ko ? "라벨 / 신호" : "Label / signal") +
        '</dt><dd>' + esc(step.label) + '</dd></div></dl><div class="rlhfStepNote">' + esc(step.note) + '</div></article>';
    }).join("");
    return '<details class="theoryLesson rlhfLesson"><summary class="theoryLessonSummary"><span class="theoryLessonNo">LESSON 4</span>' +
      '<span class="theoryLessonTitle"><b>RLHF · Training a Helpful Language Model</b><small>' +
      esc(ko ? "지식 축적에서 사람 선호에 맞는 답변까지" : "From accumulated knowledge to human-preferred answers") +
      '</small></span><span class="theoryLessonToggle" aria-hidden="true"></span></summary>' +
      '<div class="theoryLessonBody"><p class="rlhfLead">' + esc(ko
        ? "RLHF(Reinforcement Learning from Human Feedback)는 사람의 선호 신호를 이용해 언어 모델의 답변을 더 유용하고 안전한 방향으로 조정하는 과정입니다."
        : "RLHF (Reinforcement Learning from Human Feedback) uses human preference signals to make a language model more helpful and aligned.") +
      '</p><div class="rlhfGrid">' + cards + '</div><div class="rlhfFlow">' +
      '<span>0 · ' + esc(ko ? "지식 축적" : "Build knowledge") + '</span><b>→</b><span>1 · ' +
      esc(ko ? "답하는 법 학습" : "Learn to answer") + '</span><b>→</b><span>2 · ' +
      esc(ko ? "좋은 답을 판단하는 심판" : "Build a reward critic") + '</span><b>→</b><span>3 · ' +
      esc(ko ? "심판 점수로 답변 개선" : "Improve with reward scores") + '</span></div>' +
      '<div class="rlhfTakeaway"><span>ONE-LINE SUMMARY</span><p>' + esc(ko
        ? "0단계에서 지식을 쌓고, 1단계에서 답하는 법을 배우고, 2단계에서 좋은 답을 판단하는 심판을 만들고, 3단계에서 그 심판의 점수로 답을 더 좋게 다듬습니다."
        : "Step 0 builds knowledge, Step 1 teaches the model to answer, Step 2 trains a critic of answer quality, and Step 3 refines the model with the critic's scores.") +
      '</p><small>' + esc(ko
        ? "표의 수치는 모두 근사값이며 외울 필요는 없습니다. 슬라이드에 RLHF라는 이름이 직접 나오지 않더라도 이 과정은 같은 아이디어를 설명합니다."
        : "All quantities are approximate and do not need to be memorized. The slides may not name RLHF directly, but they describe this same idea.") +
      '</small></div></div></details>';
  }
  function aiHtml(lang) {
    return pageHeader(lang) +
      '<section class="theoryHero"><span class="theoryEyebrow">BASIC AI · OPEN LESSON</span><h1>Artificial Intelligence</h1>' +
      '<p>' + esc(local(lang,
        "AI는 경험이나 규칙을 이용해 문제 상태를 판단하고, 가능한 행동을 고르며, 원하는 목표에 도달하는 시스템을 연구합니다. 시험보다 먼저, 알고리즘이 무엇을 기준으로 선택하는지 그림으로 이해해 보세요.",
        "AI studies systems that use experience or rules to evaluate states, choose actions, and reach goals. Before exam questions, build an intuition for what each algorithm uses to make its next choice.")) +
      '</p><div class="theoryHeroTags"><span>State space</span><span>Search</span><span>Heuristics</span><span>Games</span><span>Visual learning</span></div></section>' +
      searchAnimationHtml(lang) + transformerLessonHtml(lang) + unsupervisedLessonHtml(lang) + rlhfLessonHtml(lang) + '</div>';
  }
  function comingSoonHtml(category, lang) {
    return pageHeader(lang) + '<section class="theoryEmpty"><span class="theoryEmptyIcon">' + esc(category.icon) +
      '</span><h1>' + esc(category.title) + '</h1><p>' + esc(local(lang,
        "이 공개 학습 공간은 곧 더 많은 개념 강의로 채워집니다. 지금은 Artificial Intelligence에서 Search Algorithms를 먼저 공부할 수 있습니다.",
        "This public learning space will soon include more concept lessons. For now, start with Search Algorithms in Artificial Intelligence.")) +
      '</p></section></div>';
  }
  function dataScienceHtml(lang) {
    var ko = lang === "ko", suffix = ko ? "ko" : "en";
    var parts = [1, 2].map(function (part) {
      return '<details class="theoryLesson bigDataLesson"' + (part === 1 ? " open" : "") + '>' +
        '<summary class="theoryLessonSummary"><span class="theoryLessonNo">PART ' + part + '</span>' +
        '<span class="theoryLessonTitle"><b>BIG DATA Analysis (' + part + ')</b><small>' +
        esc(ko ? "원본 문서 · 강조 색상과 구조 그대로" : "Original document · formatting and highlights preserved") +
        '</small></span><span class="theoryLessonToggle" aria-hidden="true"></span></summary>' +
        '<div class="bigDataFrameWrap"><div class="bigDataTools"><a href="theory/big-data/part-' + part + '-' + suffix +
        '.html" target="_blank" rel="noopener noreferrer">' + esc(ko ? "새 탭에서 문서 열기 ↗" : "Open document in new tab ↗") +
        '</a><span>' + esc(ko ? "스크롤은 바깥 페이지에서 이어집니다" : "Scroll naturally with the page") +
        '</span></div><iframe class="bigDataFrame" src="theory/big-data/part-' + part + '-' + suffix +
        '.html" title="BIG DATA Analysis Part ' + part + '" loading="lazy"></iframe></div></details>';
    }).join("");
    return pageHeader(lang) +
      '<section class="theoryHero dataScienceHero"><span class="theoryEyebrow">DATA SCIENCE · OPEN NOTES</span><h1>Big Data Analysis</h1>' +
      '<p>' + esc(ko
        ? "Prediction과 Classification 모델을 중심으로 정리한 원문 노트입니다. 빨간색 강조, 노란색 형광펜, 구조와 문장을 원본 그대로 표시합니다."
        : "Original notes covering prediction and classification models. Red emphasis, yellow highlights, structure, and wording are preserved exactly as authored.") +
      '</p><div class="theoryHeroTags"><span>Prediction</span><span>Classification</span><span>Regression</span><span>Ensemble</span><span>Neural Networks</span></div></section>' +
      '<div class="bigDataLessons">' + parts + '</div></div>';
  }
  function deepLearningHtml(lang) {
    var ko = lang === "ko";
    var sourcePath = "theory/deep-learning/dnd-1-2" + (ko ? ".md" : "-en.md");
    return pageHeader(lang) +
      '<section class="theoryHero deepLearningHero"><span class="theoryEyebrow">DEEP LEARNING · OPEN NOTES</span>' +
      '<h1>Deep Learning</h1><p>' + esc(ko
        ? "지도학습과 최적화의 기초에서 NumPy, CNN, RNN, Attention, Transformer까지 한 흐름으로 정리한 공개 학습 노트입니다. 큰 단원 안에서 필요한 작은 개념만 펼쳐 보세요."
        : "A public concept guide connecting supervised learning and optimization with NumPy, CNNs, RNNs, attention, and Transformers. Open only the small topic you need within each larger unit.") +
      '</p><div class="theoryHeroTags"><span>Foundations</span><span>NumPy</span><span>CNN</span><span>RNN</span><span>Attention</span><span>Transformer</span></div></section>' +
      '<div class="deepLearningTools"><a href="' + sourcePath + '" target="_blank" rel="noopener noreferrer">' +
      esc(ko ? "원문 Markdown 열기 ↗" : "Open original Markdown ↗") + '</a><span>' +
      esc(ko ? "기본은 모두 닫힘 · 토글은 한 줄에 하나씩 표시" : "All notes start collapsed · one toggle per row") +
      '</span></div><div id="deepLearningNotes" class="deepLearningNotes" aria-live="polite">' +
      '<p class="deepLearningLoading">' + esc(ko ? "Deep Learning 노트를 불러오는 중…" : "Loading Deep Learning notes…") +
      '</p></div></div>';
  }
  function inlineDeepMarkdown(value) {
    return esc(value)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }
  function deepMarkdownToHtml(lines) {
    var html = [], listType = "", paragraph = [], tableRows = [];
    function flushParagraph() {
      if (paragraph.length) {
        html.push("<p>" + paragraph.map(inlineDeepMarkdown).join("<br>") + "</p>");
        paragraph = [];
      }
    }
    function closeList() {
      if (listType) { html.push("</" + listType + ">"); listType = ""; }
    }
    function isTableSeparator(line) {
      return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
    }
    function tableCells(line) {
      return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (cell) {
        return cell.trim().replace(/<br>/g, " ");
      });
    }
    function flushTable() {
      if (!tableRows.length) return;
      var head = tableRows[0];
      html.push('<div class="deepLearningTableWrap"><table><thead><tr>' +
        head.map(function (cell) { return "<th>" + inlineDeepMarkdown(cell) + "</th>"; }).join("") +
        "</tr></thead><tbody>" + tableRows.slice(1).map(function (row) {
          return "<tr>" + row.map(function (cell) { return "<td>" + inlineDeepMarkdown(cell) + "</td>"; }).join("") + "</tr>";
        }).join("") + "</tbody></table></div>");
      tableRows = [];
    }
    lines.forEach(function (raw, index) {
      var line = raw.replace(/\r$/, ""), bullet = /^\s*[*-]\s+(.+)$/.exec(line);
      var ordered = /^\s*(\d+)\.\s+(.+)$/.exec(line);
      if (!line.trim()) { flushParagraph(); closeList(); flushTable(); return; }
      if (line.indexOf("|") !== -1 && (index + 1 < lines.length) && isTableSeparator(lines[index + 1])) {
        flushParagraph(); closeList(); tableRows.push(tableCells(line)); return;
      }
      if (tableRows.length && line.indexOf("|") !== -1 && !isTableSeparator(line)) {
        tableRows.push(tableCells(line)); return;
      }
      if (isTableSeparator(line)) return;
      if (bullet || ordered) {
        flushParagraph(); flushTable();
        var nextType = bullet ? "ul" : "ol";
        if (listType !== nextType) { closeList(); html.push("<" + nextType + ">"); listType = nextType; }
        html.push("<li>" + inlineDeepMarkdown(bullet ? bullet[1] : ordered[2]) + "</li>");
        return;
      }
      closeList(); flushTable(); paragraph.push(line);
    });
    flushParagraph(); closeList(); flushTable();
    return html.join("");
  }
  function parseDeepLearningMarkdown(markdown) {
    var lines = String(markdown || "").replace(/^\uFEFF/, "").split(/\r?\n/);
    var part = "", group = "", notes = [], preface = [];
    var currentNote = null;
    lines.forEach(function (line) {
      var partMatch = /^# (PART \d+\..+)$/.exec(line);
      var groupMatch = /^## (.+)$/.exec(line);
      var noteMatch = /^### (.+)$/.exec(line);
      if (/^# Deep Network Development/.test(line)) return;
      if (partMatch) {
        part = partMatch[1].replace(/^PART /, "Part ");
        group = "";
        currentNote = null;
        return;
      }
      if (groupMatch) {
        group = groupMatch[1].replace(/^\[(?:그룹|Group) [^\]]+\]\s*/, "");
        currentNote = null;
        return;
      }
      if (noteMatch) {
        currentNote = { part: part, group: group, title: noteMatch[1], lines: [] };
        notes.push(currentNote);
        return;
      }
      if (currentNote) currentNote.lines.push(line);
      else if (!part && line.trim() && line.trim() !== "---") preface.push(line);
    });
    if (part.indexOf("Part 3") !== -1) {
      var start = lines.findIndex(function (line) { return line.indexOf("# PART 3.") === 0; });
      if (start !== -1) {
        notes.push({
          part: "Part 3 · Final check",
          group: "시험 직전 최종 함정 점검",
          title: "최종 체크리스트",
          lines: lines.slice(start + 1).filter(function (line) { return line.trim() !== "---"; })
        });
      }
    }
    return { preface: preface, notes: notes };
  }
  function deepLearningNotesHtml(parsed, lang) {
    var grouped = new Map(), fallbackPart = "", count = 0;
    var demoMap = [
      ["paradigm"], ["onlytheta"], ["taskmatch", "msebce"], ["shape"], ["scaling", "outlier"],
      ["convex"], ["normaleq"], ["polyfit"], ["earlystop", "g_param"],
      ["linstack", "actfn"], ["dense"], ["minibatch"], ["backprop"],
      ["npattr"], ["indexing"], ["broadcast"], ["viewcopy"], ["axis", "mask"],
      ["maemse"], ["confusion"], ["augorder", "labelpres"], ["dropout"],
      ["cnnparams"], ["convsize"], ["equiv"], ["flatten"],
      ["vanish"], ["bn"], ["resnet"], ["transfer"],
      ["rnn", "temp"], ["embed", "attn"], ["rnnvstf", "selfattn", "posenc", "ae"],
      ["g_learn", "g_train"]
    ];
    parsed.notes.forEach(function (note) {
      var part = note.part || fallbackPart || (lang === "ko" ? "통합 노트" : "Integrated notes");
      var group = note.group || part;
      var title = note.title;
      if (lang !== "ko" && title === "최종 체크리스트") {
        group = "Final trap-checking checklist";
        title = "Final checklist";
      }
      var translatedNote = { part: part, group: group, title: title, lines: note.lines };
      var key = part + "\u0000" + group;
      if (!grouped.has(key)) grouped.set(key, { part: part, group: group, notes: [] });
      grouped.get(key).notes.push(translatedNote);
    });
    var sections = [];
    grouped.forEach(function (section) {
      var body = section.notes.map(function (note) {
        count++;
        var demos = demoMap[count - 1] || [];
        var animation = demos.length
          ? '<div class="deepLearningNoteAnimation"><div class="deepLearningNoteAnimationHead"><b>' +
            (lang === "ko" ? "인터랙티브 애니메이션" : "Interactive animation") + '</b><span>' +
            (lang === "ko" ? "토글을 열면 시작됩니다" : "Starts when this note opens") +
            '</span></div><iframe class="deepLearningNoteAnimationFrame" data-deep-note-animation-src="' +
            'theory/deep-learning/DND_theory_animated.html?demo=' + demos.join(",") + '" title="' +
            esc(note.title + " animation") + '"></iframe><p class="deepLearningAnimationNotice">' +
            (lang === "ko" ? "컨트롤과 설명은 원본 애니메이션의 한국어 표기를 그대로 사용합니다." :
              "Controls and labels inside the original interactive visual guide are shown in Korean.") +
            '</p></div>'
          : "";
        return '<details class="deepLearningNote"><summary><span class="deepLearningNoteNo">' +
          String(count).padStart(2, "0") + '</span><span class="deepLearningNoteTitle">' +
          inlineDeepMarkdown(note.title) + '</span><span class="theoryLessonToggle" aria-hidden="true"></span></summary>' +
          '<div class="deepLearningNoteBody">' + animation + deepMarkdownToHtml(note.lines) + '</div></details>';
      }).join("");
      sections.push('<section class="deepLearningGroup"><div class="deepLearningGroupHead"><span>' +
        esc(section.part) + '</span><h2>' + inlineDeepMarkdown(section.group) + '</h2></div>' +
        '<div class="deepLearningGrid">' + body + '</div></section>');
    });
    return sections.join("");
  }
  function loadDeepLearningNotes(host, lang) {
    var target = host && host.querySelector ? host.querySelector("#deepLearningNotes") : null;
    if (!target || typeof window.fetch !== "function") return;
    var sourcePath = "theory/deep-learning/dnd-1-2" + (lang === "ko" ? ".md" : "-en.md");
    window.fetch(sourcePath, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (markdown) {
        target.innerHTML = deepLearningNotesHtml(parseDeepLearningMarkdown(markdown), lang);
        startDeepLearningNoteAnimations(target);
        if (typeof window.__typesetQuestionMath === "function") window.__typesetQuestionMath();
      })
      .catch(function () {
        target.innerHTML = '<p class="deepLearningError">' + esc(lang === "ko"
          ? "공개 노트를 불러오지 못했습니다. 위의 원문 Markdown 링크를 사용해 주세요."
          : "The public notes could not be loaded. Use the original Markdown link above.") + '</p>';
      });
  }
  function startDeepLearningNoteAnimations(host) {
    if (!host || !host.querySelectorAll) return;
    host.querySelectorAll(".deepLearningNote").forEach(function (note) {
      var frame = note.querySelector(".deepLearningNoteAnimationFrame");
      if (!frame) return;
      note.addEventListener("toggle", function () {
        if (note.open && !frame.getAttribute("src")) {
          frame.setAttribute("src", frame.getAttribute("data-deep-note-animation-src"));
        }
      });
    });
  }
  function stop() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }
  function startAnimation(host) {
    stop();
    var canvases = host && host.querySelectorAll ? host.querySelectorAll("[data-theory-canvas]") : [];
    if (!canvases || canvases.length !== 7) return;
    var W = 12, H = 8, CS = 26, S = [0, 3], G = [11, 6];
    var key = function (x, y) { return x + "," + y; };
    var walls = new Set(), mud = new Set();
    for (var y = 0; y < 6; y++) walls.add(key(4, y));
    for (var y2 = 2; y2 < 8; y2++) walls.add(key(8, y2));
    for (var x = 5; x < 7; x++) walls.add(key(x, 3));
    for (var x2 = 9; x2 < 11; x2++) for (var y3 = 3; y3 < 6; y3++) mud.add(key(x2, y3));
    for (var x3 = 1; x3 < 3; x3++) for (var y4 = 5; y4 < 7; y4++) mud.add(key(x3, y4));
    var startKey = key.apply(null, S), goalKey = key.apply(null, G);
    var cost = function (k) { return mud.has(k) ? 5 : 1; };
    var neighbors = function (x, y, order) {
      return (order || [[1, 0], [0, 1], [-1, 0], [0, -1]]).map(function (d) {
        return [x + d[0], y + d[1]];
      }).filter(function (p) { return p[0] >= 0 && p[1] >= 0 && p[0] < W && p[1] < H && !walls.has(key(p[0], p[1])); });
    };
    function base(ctx) {
      ctx.clearRect(0, 0, 312, 208);
      for (var yy = 0; yy < H; yy++) for (var xx = 0; xx < W; xx++) {
        var k = key(xx, yy);
        ctx.fillStyle = walls.has(k) ? "#5F5E5A" : mud.has(k) ? "#FAC775" : "rgba(136,135,128,.16)";
        ctx.fillRect(xx * CS + 1, yy * CS + 1, CS - 2, CS - 2);
      }
    }
    function cell(ctx, k, color) {
      var p = k.split(",").map(Number);
      ctx.fillStyle = color;
      ctx.fillRect(p[0] * CS + 1, p[1] * CS + 1, CS - 2, CS - 2);
    }
    function ends(ctx) {
      [[startKey, "S"], [goalKey, "G"]].forEach(function (end) {
        cell(ctx, end[0], "#3C3489");
        var p = end[0].split(",").map(Number);
        ctx.fillStyle = "#EEEDFE"; ctx.font = "500 15px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(end[1], p[0] * CS + CS / 2, p[1] * CS + CS / 2 + 1);
      });
    }
    function search(type) {
      var steps = [], parent = {}, scores = {}, frontier = [{ point: S, priority: 0 }], seen = new Set([startKey]), done = new Set();
      scores[startKey] = 0;
      var heuristic = function (x, y) { return Math.abs(x - G[0]) + Math.abs(y - G[1]); };
      while (frontier.length) {
        var current;
        if (type === "bfs") current = frontier.shift();
        else if (type === "dfs") current = frontier.pop();
        else { frontier.sort(function (a, b) { return a.priority - b.priority; }); current = frontier.shift(); }
        var currentKey = key(current.point[0], current.point[1]);
        if (done.has(currentKey)) continue;
        done.add(currentKey);
        steps.push({ explored: currentKey, frontier: frontier.map(function (f) { return key(f.point[0], f.point[1]); }) });
        if (currentKey === goalKey) break;
        neighbors(current.point[0], current.point[1]).forEach(function (next) {
          var nextKey = key(next[0], next[1]), nextScore = scores[currentKey] + cost(nextKey);
          if (type === "bfs" || type === "dfs") {
            if (seen.has(nextKey)) return;
            seen.add(nextKey); scores[nextKey] = nextScore; parent[nextKey] = currentKey;
            frontier.push({ point: next, priority: 0 });
          } else if (scores[nextKey] === undefined || nextScore < scores[nextKey]) {
            scores[nextKey] = nextScore; parent[nextKey] = currentKey;
            frontier.push({ point: next, priority: type === "astar" ? nextScore + heuristic(next[0], next[1]) : nextScore });
          }
        });
      }
      var path = [], cursor = goalKey;
      while (cursor && cursor !== startKey) { path.unshift(cursor); cursor = parent[cursor]; }
      return { steps: steps, path: path };
    }
    function gridPanel(canvas, type) {
      var ctx = canvas.getContext("2d"), result = search(type);
      return { length: result.steps.length + 1, draw: function (frame) {
        base(ctx);
        var count = Math.min(frame, result.steps.length);
        for (var i = 0; i < count; i++) cell(ctx, result.steps[i].explored, "#7F77DD");
        if (count > 0 && count < result.steps.length) result.steps[count - 1].frontier.forEach(function (f) { cell(ctx, f, "#5DCAA5"); });
        if (frame >= result.steps.length) result.path.forEach(function (p) { cell(ctx, p, "#D85A30"); });
        ends(ctx);
      } };
    }
    function backtrackingPanel(canvas) {
      var ctx = canvas.getContext("2d"), frames = [], visited = new Set([startKey]), stack = [startKey], dead = new Set();
      function snapshot() { frames.push({ stack: stack.slice(), dead: new Set(dead) }); }
      function visit(k) {
        snapshot();
        if (k === goalKey) return true;
        var p = k.split(",").map(Number);
        var found = neighbors(p[0], p[1], [[0, -1], [1, 0], [0, 1], [-1, 0]]).some(function (next) {
          var nextKey = key(next[0], next[1]);
          if (visited.has(nextKey)) return false;
          visited.add(nextKey); stack.push(nextKey);
          if (visit(nextKey)) return true;
          stack.pop(); dead.add(nextKey); snapshot();
          return false;
        });
        return found;
      }
      visit(startKey);
      return { length: frames.length, draw: function (frame) {
        base(ctx);
        var state = frames[Math.min(frame, frames.length - 1)];
        state.dead.forEach(function (d) { cell(ctx, d, "#B4B2A9"); });
        state.stack.forEach(function (s) { cell(ctx, s, frame >= frames.length - 1 ? "#D85A30" : "#7F77DD"); });
        ends(ctx);
      } };
    }
    function hillPanel(canvas) {
      var ctx = canvas.getContext("2d"), alternate = 0;
      var fn = function (x) { return 55 * Math.exp(-Math.pow((x - 25) / 9, 2)) + 95 * Math.exp(-Math.pow((x - 72) / 11, 2)) + 8; };
      var X = function (x) { return 6 + x * 3; }, Y = function (v) { return 200 - v * 1.7; };
      function trace(start) {
        var points = [start], current = start;
        while (true) {
          var left = fn(current - 1), right = fn(current + 1), here = fn(current);
          if (Math.max(left, right) <= here) break;
          current += left > right ? -1 : 1; points.push(current);
        }
        return points;
      }
      var traces = [trace(8), trace(52)];
      return { length: Math.max(traces[0].length, traces[1].length), next: function () { alternate = 1 - alternate; }, draw: function (frame) {
        var points = traces[alternate];
        ctx.clearRect(0, 0, 312, 208); ctx.beginPath();
        for (var i = 0; i <= 100; i++) ctx[i ? "lineTo" : "moveTo"](X(i), Y(fn(i)));
        ctx.lineTo(X(100), 205); ctx.lineTo(X(0), 205); ctx.closePath();
        ctx.fillStyle = "#E1F5EE"; ctx.fill(); ctx.strokeStyle = "#1D9E75"; ctx.lineWidth = 2.5; ctx.stroke();
        var at = Math.min(frame, points.length - 1);
        ctx.fillStyle = "#F0997B";
        for (var j = 0; j < at; j++) { ctx.beginPath(); ctx.arc(X(points[j]), Y(fn(points[j])) - 8, 3, 0, 7); ctx.fill(); }
        ctx.beginPath(); ctx.arc(X(points[at]), Y(fn(points[at])) - 9, 9, 0, 7); ctx.fillStyle = "#D85A30"; ctx.fill();
        ctx.fillStyle = "#1f2937"; ctx.font = "500 13px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(frame >= points.length - 1 ? (alternate ? "Global max" : "Stuck: local max") : (alternate ? "Start right" : "Start left"), 156, 22);
      } };
    }
    function minimaxPanel(canvas) {
      var ctx = canvas.getContext("2d"), leaves = [[3, 12, 8], [2, 4, 6], [14, 5, 2]], mins = leaves.map(function (a) { return Math.min.apply(null, a); });
      var best = Math.max.apply(null, mins), bestIndex = mins.indexOf(best), centers = [56, 156, 256], stepCount = 35;
      function box(x, y, width, height, fill, labelText, textColor) {
        ctx.fillStyle = fill; ctx.fillRect(x - width / 2, y - height / 2, width, height);
        ctx.fillStyle = textColor; ctx.font = "500 15px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(labelText, x, y + 1);
      }
      return { length: stepCount, draw: function (frame) {
        var stage = Math.floor(frame / 7);
        ctx.clearRect(0, 0, 312, 208);
        centers.forEach(function (cx, branch) {
          ctx.strokeStyle = stage >= 4 && branch === bestIndex ? "#D85A30" : "rgba(136,135,128,.6)";
          ctx.lineWidth = stage >= 4 && branch === bestIndex ? 4 : 1.5;
          ctx.beginPath(); ctx.moveTo(156, 40); ctx.lineTo(cx, 92); ctx.stroke();
          leaves[branch].forEach(function (_, leaf) {
            var lx = cx - 30 + leaf * 30;
            var highlighted = stage > branch && leaves[branch][leaf] === mins[branch];
            ctx.strokeStyle = highlighted ? "#7F77DD" : "rgba(136,135,128,.6)"; ctx.lineWidth = highlighted ? 3 : 1.5;
            ctx.beginPath(); ctx.moveTo(cx, 122); ctx.lineTo(lx, 168); ctx.stroke();
          });
        });
        box(156, 26, 60, 30, "#FAECE7", stage >= 4 ? String(best) : "MAX", "#712B13");
        centers.forEach(function (cx, branch) {
          box(cx, 107, 46, 30, "#EEEDFE", stage > branch ? String(mins[branch]) : "MIN", "#3C3489");
          leaves[branch].forEach(function (value, leaf) { box(cx - 30 + leaf * 30, 183, 26, 28, "#F1EFE8", String(value), "#444441"); });
        });
      } };
    }
    var panels = [
      gridPanel(canvases[0], "bfs"), gridPanel(canvases[1], "dfs"), backtrackingPanel(canvases[2]),
      gridPanel(canvases[3], "ucs"), gridPanel(canvases[4], "astar"), hillPanel(canvases[5]), minimaxPanel(canvases[6])
    ];
    var frames = panels.map(function () { return 0; });
    panels.forEach(function (panel) { panel.draw(0); });
    timer = setInterval(function () {
      panels.forEach(function (panel, index) {
        frames[index]++;
        if (frames[index] > panel.length + 18) { frames[index] = 0; if (panel.next) panel.next(); }
        panel.draw(Math.min(frames[index], panel.length));
      });
    }, 120);
    startUnsupervised(host);
  }
  function startUnsupervised(host) {
    if (!host || !host.querySelector) return;
    var ko = document.documentElement && document.documentElement.lang === "ko";
    var byId = function (id) { return host.querySelector("#" + id); };
    var digitPatterns = [
      "00111100/01100110/11000011/11000011/11000011/11000011/01100110/00111100",
      "00111000/01111000/00011000/00011000/00011000/00011000/00011000/01111110",
      "01111100/11000110/00000110/00001100/00111000/01100000/11000000/11111110",
      "01111110/00000110/00001100/00111100/00000110/00000110/11000110/01111100",
      "00111100/01100110/11000011/11000111/01111011/00000011/11000110/01111100",
      "11111100/11000000/11000000/11111100/00000110/00000110/11000110/01111100",
      "00111100/01100110/11000011/01111110/11000011/11000011/01100110/00111100"
    ].map(function (pattern) {
      return pattern.split("/").join("").split("").map(function (pixel) { return Number(pixel); });
    });
    var autoIndex = 0, denoiseIndex = 0;
    function clamp(value) { return Math.max(0, Math.min(1, value)); }
    function drawDigit(canvas, pixels, noisy, strength) {
      if (!canvas) return;
      var ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 8, 8);
      for (var y = 0; y < 8; y++) {
        for (var x = 0; x < 8; x++) {
          var index = y * 8 + x, value = pixels[index];
          if (noisy) value += (Math.random() - .5) * strength;
          value = clamp(value);
          var shade = Math.round(255 - value * 235);
          ctx.fillStyle = "rgb(" + shade + "," + shade + "," + shade + ")";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    function smoothedDigit(source, amount) {
      return source.map(function (value, index) {
        var x = index % 8, y = Math.floor(index / 8), total = value * (2.5 + amount), count = 2.5 + amount;
        if (x > 0) { total += source[index - 1]; count += 1; }
        if (x < 7) { total += source[index + 1]; count += 1; }
        if (y > 0) { total += source[index - 8]; count += 1; }
        if (y < 7) { total += source[index + 8]; count += 1; }
        return clamp(total / count);
      });
    }
    function generatedDigit(scale, shift) {
      var base = digitPatterns[shift % digitPatterns.length];
      return base.map(function (value, index) {
        var x = index % 8, y = Math.floor(index / 8);
        var wave = Math.sin((x + y + shift) * 1.7) * .16 * scale;
        var neighbor = base[(y * 8 + ((x + Math.round(Math.sin(shift + y) * scale / 3)) + 8) % 8)];
        return clamp(value * .72 + neighbor * .28 + wave);
      });
    }
    function drawCluster() {
      var canvas = byId("usCluster"), slider = byId("usIteration"), output = byId("usIterationValue"), note = byId("usClusterNote");
      if (!canvas || !slider) return;
      var ctx = canvas.getContext("2d"), step = Number(slider.value);
      output.value = step;
      var points = [[58, 80], [84, 63], [98, 105], [142, 72], [171, 98], [204, 64], [250, 84], [274, 110], [310, 74],
        [74, 195], [108, 178], [145, 210], [185, 184], [224, 202], [275, 188], [316, 222]].map(function (p) { return { x: p[0], y: p[1] }; });
      var centerSequences = [
        [[55, 150], [58, 102], [82, 86], [82, 86], [82, 86], [82, 86], [82, 86]],
        [[185, 55], [183, 78], [214, 83], [214, 83], [214, 83], [214, 83], [214, 83]],
        [[325, 230], [195, 202], [207, 198], [207, 198], [207, 198], [207, 198], [207, 198]]
      ];
      var colors = ["#d85a30", "#1d9e75", "#175cd3"];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#e4e7ec"; ctx.lineWidth = 1;
      for (var gx = 40; gx < 380; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 18); ctx.lineTo(gx, 242); ctx.stroke(); }
      for (var gy = 38; gy < 260; gy += 40) { ctx.beginPath(); ctx.moveTo(18, gy); ctx.lineTo(362, gy); ctx.stroke(); }
      points.forEach(function (point) {
        var nearest = 0, distance = Infinity;
        centerSequences.forEach(function (sequence, index) {
          var center = sequence[step], d = Math.pow(point.x - center[0], 2) + Math.pow(point.y - center[1], 2);
          if (d < distance) { distance = d; nearest = index; }
        });
        ctx.fillStyle = step === 0 ? "#667085" : colors[nearest];
        ctx.beginPath();
        if (!step || nearest === 0) ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        else if (nearest === 1) ctx.rect(point.x - 5, point.y - 5, 10, 10);
        else { ctx.moveTo(point.x, point.y - 6); ctx.lineTo(point.x + 6, point.y + 5); ctx.lineTo(point.x - 6, point.y + 5); ctx.closePath(); }
        ctx.fill();
      });
      if (step > 0) centerSequences.forEach(function (sequence, index) {
        var center = sequence[step];
        ctx.strokeStyle = colors[index]; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(center[0] - 8, center[1]); ctx.lineTo(center[0] + 8, center[1]);
        ctx.moveTo(center[0], center[1] - 8); ctx.lineTo(center[0], center[1] + 8); ctx.stroke();
      });
      if (note) note.textContent = ko
        ? (step === 0 ? "0단계: x만 있고 아직 라벨이 없습니다." : step < 3 ? "점들을 가장 가까운 중심에 배정하고 중심을 평균 위치로 옮깁니다." : "중심과 라벨이 안정적으로 수렴했습니다.")
        : (step === 0 ? "Iteration 0: x only; no labels yet." : step < 3 ? "Assign points to the nearest center, then move each center to its mean." : "The labels and centers have converged.");
    }
    function updateAuto() {
      var slider = byId("usCodeSize"), output = byId("usCodeValue"), code = byId("usAutoCode"), note = byId("usAutoNote");
      if (!slider || !code) return;
      var k = Number(slider.value), source = digitPatterns[autoIndex % digitPatterns.length];
      output.value = k;
      drawDigit(byId("usAutoInput"), source);
      drawDigit(byId("usAutoOutput"), smoothedDigit(source, 2.8 - k / 8));
      code.innerHTML = Array.from({ length: k }, function (_, index) {
        var height = 18 + Math.abs(Math.sin(index * 1.7 + autoIndex)) * 46;
        return '<i style="height:' + Math.round(height) + 'px"></i>';
      }).join("");
      if (note) note.textContent = ko
        ? "k가 작을수록 코드가 작아지지만 재구성 x̂의 세부가 사라집니다."
        : "Smaller k compresses more, but loses detail in the reconstruction x̂.";
    }
    function updateDenoise() {
      var slider = byId("usNoise"), output = byId("usNoiseValue"), note = byId("usDenoiseNote");
      if (!slider) return;
      var noise = Number(slider.value) / 100, source = digitPatterns[denoiseIndex % digitPatterns.length];
      output.value = noise.toFixed(2);
      drawDigit(byId("usDenoiseClean"), source);
      drawDigit(byId("usDenoiseNoisy"), source, true, noise * 1.8);
      drawDigit(byId("usDenoiseOutput"), smoothedDigit(source, .4 + noise));
      if (note) note.textContent = ko
        ? "손실은 x̂와 노이즈가 없는 원본 x를 비교합니다."
        : "The loss compares x̂ with the clean original x, not with the noisy input x′.";
    }
    function updateSamples() {
      var slider = byId("usScale"), output = byId("usScaleValue"), real = byId("usRealSamples"), generated = byId("usGeneratedSamples");
      if (!slider || !real || !generated) return;
      var scale = Number(slider.value) / 10;
      output.value = scale.toFixed(1); real.innerHTML = ""; generated.innerHTML = "";
      for (var i = 0; i < 4; i++) {
        var realCanvas = document.createElement("canvas"), newCanvas = document.createElement("canvas");
        realCanvas.width = newCanvas.width = 8; realCanvas.height = newCanvas.height = 8;
        realCanvas.className = newCanvas.className = "digitCanvas";
        real.appendChild(realCanvas); generated.appendChild(newCanvas);
        drawDigit(realCanvas, digitPatterns[(i + 1) % digitPatterns.length]);
        drawDigit(newCanvas, generatedDigit(scale, i + Math.floor(Math.random() * 100)));
      }
    }
    var iteration = byId("usIteration"), codeSize = byId("usCodeSize"), noise = byId("usNoise"), scale = byId("usScale");
    if (iteration) iteration.oninput = drawCluster;
    if (codeSize) codeSize.oninput = updateAuto;
    if (noise) noise.oninput = updateDenoise;
    if (scale) scale.oninput = updateSamples;
    var autoNext = byId("usAutoNext"), denoiseNext = byId("usDenoiseNext"), generate = byId("usGenerate");
    if (autoNext) autoNext.onclick = function () { autoIndex++; updateAuto(); };
    if (denoiseNext) denoiseNext.onclick = function () { denoiseIndex++; updateDenoise(); };
    if (generate) generate.onclick = updateSamples;
    drawCluster(); updateAuto(); updateDenoise(); updateSamples();
  }
  function render(host, categoryId, lang) {
    if (!host) return;
    stop();
    var category = categories.filter(function (cat) { return cat.id === categoryId; })[0] || categories[0];
    host.innerHTML = category.id === "ai" ? aiHtml(lang)
      : category.id === "data-science" ? dataScienceHtml(lang)
      : category.id === "deep-learning" ? deepLearningHtml(lang)
      : comingSoonHtml(category, lang);
    if (category.id === "ai") startAnimation(host);
    if (category.id === "data-science") startDocumentFrames(host);
    if (category.id === "deep-learning") {
      loadDeepLearningNotes(host, lang);
    }
  }
  function startDocumentFrames(host) {
    if (!host || !host.querySelectorAll) return;
    function resize(frame) {
      try {
        var doc = frame.contentDocument || frame.contentWindow.document;
        if (!doc || !doc.documentElement) return;
        var height = Math.max(
          doc.body ? doc.body.scrollHeight : 0,
          doc.documentElement.scrollHeight,
          doc.body ? doc.body.offsetHeight : 0
        );
        if (height > 0) {
          frame.style.height = height + "px";
          frame.style.minHeight = "0";
        }
      } catch (e) { /* same-origin document may still be loading */ }
    }
    host.querySelectorAll(".bigDataFrame").forEach(function (frame) {
      frame.onload = function () { resize(frame); };
      resize(frame);
    });
  }
  window.__TheoryStudy = {
    categories: categories,
    sectionHtml: sectionHtml,
    dndSummaryHtml: dndSummaryLessonHtml,
    render: render,
    stop: stop,
    parseDeepLearningMarkdown: parseDeepLearningMarkdown,
    deepLearningNotesHtml: deepLearningNotesHtml
  };
})();
