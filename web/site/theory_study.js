/* Public, concept-first study material. It intentionally has no exam-data or sign-in dependency. */
(function () {
  "use strict";
  var timer = null;
  var categories = [
    { id: "ai", icon: "AI", className: "ai", image: "assets/courses/ai_theory.png", title: "Artificial Intelligence", ko: "인공지능",
      desc: { ko: "탐색, 에이전트, 학습의 핵심 개념", en: "Core ideas in search, agents, and learning" }, ready: true },
    { id: "data-science", icon: "DS", className: "data", image: "assets/courses/data_science_theory.png", title: "Data Science", ko: "데이터 과학",
      desc: { ko: "데이터 분석과 모델 평가의 기초", en: "Foundations of analysis and model evaluation" } },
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
      '</p></div><span class="theoryPublic">● ' + esc(local(lang, "무료 공개", "Public")) + '</span></div>' +
      '<div class="theoryGrid">' + categories.map(function (cat) {
        return '<button class="libCard theoryCard ' + cat.className + '" type="button" data-theory-category="' + cat.id + '">' +
          '<div class="libCover theoryCover"><img class="libCoverImg" src="' + esc(cat.image) + '" alt="" loading="lazy"' +
          (cat.id === "python" ? ' style="object-position:left top"' : "") + '></div>' +
          '<div class="libBody"><div class="libTitle">' + esc(cat.title) + '</div>' +
          '<div class="libSub">' + esc(cat.desc[lang] || cat.desc.ko) + '</div>' +
          '<div class="libFoot"><span>' + (cat.ready ? "Basic AI" : esc(local(lang, "준비 중", "Coming soon"))) +
          '</span><span class="theoryPublicMini">' + esc(local(lang, "공개", "Public")) + '</span></div></div></button>';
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
  function aiHtml(lang) {
    return pageHeader(lang) +
      '<section class="theoryHero"><span class="theoryEyebrow">BASIC AI · OPEN LESSON</span><h1>Artificial Intelligence</h1>' +
      '<p>' + esc(local(lang,
        "AI는 경험이나 규칙을 이용해 문제 상태를 판단하고, 가능한 행동을 고르며, 원하는 목표에 도달하는 시스템을 연구합니다. 시험보다 먼저, 알고리즘이 무엇을 기준으로 선택하는지 그림으로 이해해 보세요.",
        "AI studies systems that use experience or rules to evaluate states, choose actions, and reach goals. Before exam questions, build an intuition for what each algorithm uses to make its next choice.")) +
      '</p><div class="theoryHeroTags"><span>State space</span><span>Search</span><span>Heuristics</span><span>Games</span><span>Visual learning</span></div></section>' +
      searchAnimationHtml(lang) + transformerLessonHtml(lang) + '</div>';
  }
  function comingSoonHtml(category, lang) {
    return pageHeader(lang) + '<section class="theoryEmpty"><span class="theoryEmptyIcon">' + esc(category.icon) +
      '</span><h1>' + esc(category.title) + '</h1><p>' + esc(local(lang,
        "이 공개 학습 공간은 곧 더 많은 개념 강의로 채워집니다. 지금은 Artificial Intelligence에서 Search Algorithms를 먼저 공부할 수 있습니다.",
        "This public learning space will soon include more concept lessons. For now, start with Search Algorithms in Artificial Intelligence.")) +
      '</p></section></div>';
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
  }
  function render(host, categoryId, lang) {
    if (!host) return;
    stop();
    var category = categories.filter(function (cat) { return cat.id === categoryId; })[0] || categories[0];
    host.innerHTML = category.id === "ai" ? aiHtml(lang) : comingSoonHtml(category, lang);
    if (category.id === "ai") startAnimation(host);
  }
  window.__TheoryStudy = { categories: categories, sectionHtml: sectionHtml, render: render, stop: stop };
})();
