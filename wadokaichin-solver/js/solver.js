(function (root) {
  var N = 64;
  var SIDES = ["top", "left", "right", "bottom"];
  function parse(s) {
    var m = new Map();
    if (s) s.split(",").forEach(function (e) {
      m.set(e.charAt(0), { reading: e.slice(1, -1), score: Number(e.slice(-1)) });
    });
    return m;
  }
  function createSolver(load) {
    var cache = {};
    function bucket(i) {
      if (!cache[i]) cache[i] = load(i + ".json").catch(function (e) { delete cache[i]; throw e; });
      return cache[i];
    }
    var gradesPromise;
    function grades() {
      if (!gradesPromise) gradesPromise = load("grades.json").then(function (g) {
        var m = {};
        Object.keys(g).forEach(function (k) { Array.from(g[k]).forEach(function (c) { m[c] = Number(k); }); });
        return m;
      }).catch(function (e) { gradesPromise = null; throw e; });
      return gradesPromise;
    }
    return async function solve(input) {
      var filled = SIDES.filter(function (s) { return input[s]; });
      if (!filled.length) return { filled: 0, matched: 0, list: [] };
      var grade = await grades();
      var found = new Map();
      for (var side of filled) {
        var ch = input[side];
        var data = (await bucket(ch.codePointAt(0) % N))[ch] || ["", ""];
        var lead = side === "top" || side === "left";
        parse(data[lead ? 0 : 1]).forEach(function (w, c) {
          if (c === "々" && lead === false) return;
          if (!found.has(c)) found.set(c, { char: c, words: [], score: 0 });
          var item = found.get(c);
          item.words.push({ side: side, word: lead ? ch + c : c + ch, reading: w.reading, score: w.score });
          item.score += w.score === 2 ? 10 : w.score === 1 ? 2 : 1;
        });
      }
      var all = Array.from(found.values());
      var max = all.reduce(function (m, x) { return Math.max(m, x.words.length); }, 0);
      var need = filled.length;
      if (max < need && need >= 3 && max === need - 1) need = max;
      var list = all.filter(function (x) { return x.words.length >= need; });
      list.sort(function (a, b) {
        return b.words.length - a.words.length || b.score - a.score || (grade[a.char] || 99) - (grade[b.char] || 99) || a.char.localeCompare(b.char);
      });
      return { filled: filled.length, matched: list.length ? need : 0, list: list };
    };
  }
  root.createSolver = createSolver;
  if (typeof module !== "undefined") module.exports = createSolver;
})(typeof window !== "undefined" ? window : globalThis);
