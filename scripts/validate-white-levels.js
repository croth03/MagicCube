// Checks every white Sudoku level in index.html: valid 6x6 solution (2x3 boxes),
// clues agree with it, exactly one solution once all exploration numbers are restored,
// and the authored floor route walks from the entry (row 3, col 1) to the door
// in adjacent groups that add up to targetSum.
// Run: node scripts/validate-white-levels.js
const fs = require("fs");
const path = require("path");

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const html = fs.readFileSync(path.resolve(__dirname, "..", "index.html"), "utf8");
const match = html.match(/const WHITE_LEVELS=(\[[\s\S]*?\n\}\]);/);
assert(match, "WHITE_LEVELS not found in index.html");
const levels = Function(`return ${match[1]}`)();

const validGrid = (g) => {
  for (let i = 0; i < 6; i++) {
    if (new Set(g[i]).size !== 6 || new Set(g.map((r) => r[i])).size !== 6) return false;
  }
  for (let br = 0; br < 6; br += 2)
    for (let bc = 0; bc < 6; bc += 3) {
      const box = new Set();
      for (let r = br; r < br + 2; r++) for (let c = bc; c < bc + 3; c++) box.add(g[r][c]);
      if (box.size !== 6) return false;
    }
  return true;
};

const countSolutions = (grid, limit = 2) => {
  const g = grid.map((r) => r.slice());
  let count = 0;
  const ok = (r, c, v) => {
    for (let i = 0; i < 6; i++) if (g[r][i] === v || g[i][c] === v) return false;
    const br = Math.floor(r / 2) * 2, bc = Math.floor(c / 3) * 3;
    for (let i = br; i < br + 2; i++) for (let j = bc; j < bc + 3; j++) if (g[i][j] === v) return false;
    return true;
  };
  const rec = () => {
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 6; c++)
        if (!g[r][c]) {
          for (let v = 1; v <= 6 && count < limit; v++)
            if (ok(r, c, v)) { g[r][c] = v; rec(); g[r][c] = 0; }
          return;
        }
    count++;
  };
  rec();
  return count;
};

const expectedOrdinary = [2, 2, 3, 4, 4];
const expectedExploration = [1, 2, 3, 3, 5];
levels.forEach((L, i) => {
  const name = `${L.id || "white-" + (i + 1)}`;
  assert(validGrid(L.solution), `${name}: solution is not a valid 6x6 Sudoku`);
  L.clues.forEach((row, r) => row.forEach((v, c) => assert(!v || v === L.solution[r][c], `${name}: clue (${r},${c}) disagrees`)));
  assert(L.controlled.length === expectedExploration[i], `${name}: expected ${expectedExploration[i]} exploration number(s)`);
  const withCtrl = L.clues.map((r) => r.slice());
  L.controlled.forEach((ctrl) => {
    assert(["maze", "blue", "blue-center"].includes(ctrl.source), `${name}: unknown exploration source ${ctrl.source}`);
    assert(L.clues[ctrl.r][ctrl.c] === 0 && L.solution[ctrl.r][ctrl.c] === ctrl.value, `${name}: controlled slot mismatch`);
    withCtrl[ctrl.r][ctrl.c] = ctrl.value;
  });
  const blankRows = new Set();
  L.clues.forEach((row, r) => row.forEach((v) => { if (!v) blankRows.add(r); }));
  assert(blankRows.size >= Math.min(3 + i, 6), `${name}: blanks are clustered into only ${blankRows.size} row(s)`);
  assert(countSolutions(withCtrl) === 1, `${name}: puzzle does not have exactly one solution`);
  const route = L.route;
  assert(route[0][0] === 2 && route[0][1] === 0, `${name}: route must start beside the entry`);
  assert([2, 3].includes(L.groupSize), `${name}: unsupported group size ${L.groupSize}`);
  assert(route.length % L.groupSize === 0 && route[route.length - 1][0] === 2 && route[route.length - 1][1] === 5, `${name}: route must end on the centre tile directly at the door in a full group`);
  route.forEach((p, k) => {
    if (k) assert(Math.abs(p[0] - route[k - 1][0]) + Math.abs(p[1] - route[k - 1][1]) === 1, `${name}: route step ${k} is not adjacent`);
    if ((k + 1) % L.groupSize === 0) {
      const group = route.slice(k + 1 - L.groupSize, k + 1);
      const sum = group.reduce((n, [r, c]) => n + L.solution[r][c], 0);
      assert(sum === L.targetSum, `${name}: group ending at step ${k} totals ${sum}, not ${L.targetSum}`);
    }
  });
  const blanks = L.clues.flat().filter((v) => !v).length - L.controlled.length;
  assert(blanks === expectedOrdinary[i], `${name}: expected ${expectedOrdinary[i]} ordinary blanks, found ${blanks}`);
  const sources = L.controlled.reduce((a, x) => ({ ...a, [x.source]: (a[x.source] || 0) + 1 }), {});
  console.log(`✓ ${name}: ${blanks} ordinary blank(s) + ${L.controlled.length} exploration number(s) ${JSON.stringify(sources)}, route ${route.length} tiles, ${L.groupSize}→${L.targetSum}`);
});
console.log(`All ${levels.length} white levels valid.`);
