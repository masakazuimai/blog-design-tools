const fs = require("fs"), path = require("path"), os = require("os");
const createSolver = require("../../wadokaichin-solver/js/solver.js");
const data = path.join(__dirname, "../../wadokaichin-solver/data");
const solve = createSolver(async (f) => JSON.parse(fs.readFileSync(path.join(data, f), "utf8")));
const content = process.env.CONTENT_DIR || path.join(os.homedir(), "Projects/ios-apps/kanji-puzzle/content");
(async () => {
  const puzzles = ["puzzles-first30", "puzzles-free-a", "puzzles-free-b"].flatMap((n) => {
    const d = JSON.parse(fs.readFileSync(path.join(content, n + ".json"), "utf8"));
    return d.puzzles || d;
  });
  let hit = 0, first = 0, three = 0; const miss = [], ranks = [];
  for (const p of puzzles) {
    const r = await solve(p);
    const i = r.list.findIndex((x) => x.char === p.answer);
    if (i >= 0 && r.matched === 4) hit++; else miss.push(p.id);
    if (i === 0) first++; else ranks.push(`${p.id}:${i + 1}`);
    let ok = true;
    for (const skip of ["top", "left", "right", "bottom"]) {
      const q = await solve({ ...p, [skip]: "" });
      if (!q.list.some((x) => x.char === p.answer)) ok = false;
    }
    if (ok) three++;
  }
  console.log(`全${puzzles.length}問: 候補に出る ${hit}・1番目 ${first}・3字だけでも出る ${three}`);
  console.log("出ないもの:", miss.join(" ") || "なし");
  console.log("1番目でないもの(順位):", ranks.join(" ") || "なし");
})();
