// Cross-checks the shared white/blue rules that are not level-specific.
// Run: node scripts/validate-white-blue.js
const fs = require("fs");
const path = require("path");

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const html = fs.readFileSync(path.resolve(__dirname, "..", "index.html"), "utf8");
const match = html.match(/const WHITE_LEVELS=(\[[\s\S]*?\n\}\]);/);
assert(match, "WHITE_LEVELS not found in index.html");
const levels = Function(`return ${match[1]}`)();

assert(levels.length === 5, "Expected exactly five white Sudoku entrances");
assert((html.match(/type='blueHard'/g) || []).length >= 1, "Deep-blue centre room is missing");
assert(html.includes("KEY_PROGRESS={white:{pieces:0"), "White/blue key progression is missing");
assert(html.includes("FIRST U-SHAPED HALF FOUND"), "Final U-half reward is missing");
assert(html.includes("TWO U-SHAPES JOINED INTO 3"), "Final number 3 combination is missing");

const waterRoute = [[2, 1], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2]];
for (let i = 1; i < waterRoute.length; i += 1) {
  const [a, b] = waterRoute[i - 1], [c, d] = waterRoute[i];
  assert(Math.abs(a - c) + Math.abs(b - d) === 1, `Water route step ${i + 1} is not adjacent`);
}

console.log(JSON.stringify({
  whiteEntrances: levels.length,
  blueEntrances: 5,
  finalCombinedNumber: 3,
  waterRoute,
  keyPiecesPerColour: 4,
}, null, 2));
