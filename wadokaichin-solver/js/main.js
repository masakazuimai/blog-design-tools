(function () {
  var SIDES = ["top", "left", "right", "bottom"];
  var NAMES = { top: "上", left: "左", right: "右", bottom: "下" };
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  var sent = {};
  function track(event, params, once) {
    if (once) { if (sent[event]) return; sent[event] = true; }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: event }, params || {}));
  }

  var solve = window.createSolver(async function (file) {
    var res = await fetch("data/" + file + "?v=20261223c");
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  });
  var inputs = {};
  SIDES.forEach(function (s) { inputs[s] = document.querySelector('input[data-side="' + s + '"]'); inputs[s].placeholder = NAMES[s]; });
  var hole = $("hole"), status = $("status"), results = $("results"), more = $("more");
  var list = [], shown = 0, turn = 0, timer;

  function kanjiOf(value) {
    var m = value.match(/[\u3400-\u9fff\uf900-\ufaff々]|[\ud840-\ud87f][\udc00-\udfff]/g);
    return m ? m[m.length - 1] : "";
  }
  function showMore() {
    list.slice(shown, shown + 10).forEach(function (item) {
      var li = el("li"), words = el("ul");
      li.appendChild(el("span", "ans", item.char));
      var seen = new Set();
      item.words.forEach(function (w) {
        if (seen.has(w.word)) return;
        seen.add(w.word);
        var row = el("li");
        row.style.cssText = "display:block;padding:0;border:0";
        row.appendChild(el("span", "word", w.word));
        row.appendChild(el("span", "yomi", w.reading));
        words.appendChild(row);
      });
      li.appendChild(words);
      results.appendChild(li);
    });
    shown = Math.min(shown + 10, list.length);
    more.hidden = shown >= list.length;
  }
  async function run() {
    var mine = ++turn, input = {};
    SIDES.forEach(function (s) { input[s] = kanjiOf(inputs[s].value); });
    var res;
    try {
      res = await solve(input);
    } catch (e) {
      if (mine === turn) status.textContent = "辞書を読み込めませんでした。通信を確かめて、もう一度入力してください。";
      return;
    }
    if (mine !== turn) return;
    list = res.list; shown = 0;
    results.textContent = "";
    more.hidden = true;
    hole.textContent = list.length ? list[0].char : "？";
    hole.classList.toggle("found", list.length > 0);
    if (!res.filled) {
      var typed = SIDES.some(function (s) { return inputs[s].value; });
      status.textContent = typed ? "漢字を1字入れてください。" : "矢印の向きに読むと二字熟語になります。";
      return;
    }
    if (!list.length) { status.textContent = "当てはまる字が見つかりませんでした。漢字と場所を確かめてください。"; return; }
    status.textContent = res.matched < res.filled
      ? res.filled + "字全部がそろう字はありません。" + res.matched + "字がそろう候補：" + list.length + "字"
      : "候補は" + list.length + "字です。";
    showMore();
    track("wado_solve", { filled: res.filled }, true);
  }
  function later() { clearTimeout(timer); timer = setTimeout(run, 150); }
  function tidy(input) { var k = kanjiOf(input.value); if (k) input.value = k; }

  SIDES.forEach(function (s) {
    var i = inputs[s];
    i.addEventListener("input", function (e) { if (!e.isComposing) later(); });
    i.addEventListener("compositionend", function () { setTimeout(function () { tidy(i); later(); }, 0); });
    i.addEventListener("change", function () { tidy(i); later(); });
    i.addEventListener("focus", function () { i.select(); });
  });
  more.addEventListener("click", showMore);
  $("example").addEventListener("click", function () {
    var ex = { top: "純", left: "写", right: "似", bottom: "空" };
    SIDES.forEach(function (s) { inputs[s].value = ex[s]; });
    run();
  });
  $("clear").addEventListener("click", function () {
    SIDES.forEach(function (s) { inputs[s].value = ""; });
    run();
  });
  $("app-link").addEventListener("click", function () { track("wado_app_click", { place: "wadokaichin-solver" }); });

  var quiz = window.WADO_QUIZ, at = 0;
  var board = $("quiz"), choices = $("choices"), qStatus = $("q-status"), notes = $("notes"), next = $("next"), hint = $("hint");
  var qHole = board.querySelector(".hole");
  function ask() {
    var p = quiz[at];
    $("q-count").textContent = "第" + (at + 1) + "問（全" + quiz.length + "問）";
    SIDES.forEach(function (s) { board.querySelector("." + s).textContent = p[s]; });
    qHole.textContent = "？"; qHole.className = "hole";
    choices.textContent = ""; notes.textContent = ""; qStatus.textContent = "";
    next.hidden = true; hint.hidden = false;
    p.choices.forEach(function (c) {
      var b = el("button", "", c);
      b.type = "button";
      b.addEventListener("click", function () { answer(b, c); });
      choices.appendChild(b);
    });
  }
  function answer(button, c) {
    var p = quiz[at];
    if (c !== p.answer) {
      button.classList.add("wrong"); button.disabled = true;
      qStatus.textContent = "ちがいます。もう一度選んでください。";
      return;
    }
    button.classList.add("ok");
    choices.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
    qHole.textContent = c; qHole.className = "hole found pressed";
    qStatus.textContent = at === quiz.length - 1 ? "正解です。5問はこれで終わりです。" : "正解です。";
    p.notes.forEach(function (n) {
      var li = el("li");
      li.appendChild(el("span", "word", n.word));
      li.appendChild(el("span", "yomi", n.reading));
      li.appendChild(el("p", "", n.meaning));
      notes.appendChild(li);
    });
    hint.hidden = true;
    next.hidden = false;
    next.textContent = at === quiz.length - 1 ? "最初からもう一度" : "次の問題へ";
    track("wado_quiz_correct", { question: at + 1 });
  }
  hint.addEventListener("click", function () {
    qStatus.textContent = "答えの読みは「" + Array.from(quiz[at].answerReading)[0] + "」で始まります。";
  });
  next.addEventListener("click", function () { at = (at + 1) % quiz.length; ask(); board.scrollIntoView({ block: "start" }); });
  ask();
})();
