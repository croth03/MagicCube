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
assert(html.includes("part:'leftU',value:3"), "Final U-half reward is missing");
assert(html.includes("digitPoints(targetValue)"), "Sky rooms are not rendering number-shaped stars");
assert(html.includes("function makeNumberOrbs"), "Surface number orbs are missing");
assert(html.includes("function promptUnlockNumber"), "Inventory-to-wall number activation is missing");
assert(html.includes("data-entry=\"white-5\""), "Per-room developer shortcuts are missing");
assert(!html.includes("nextBlueDiscovery(activeWhite)"), "Blue rooms are still tied to the active white room");

const requiredNumbers = levels.flatMap((level) => level.controlled.map((slot) => slot.value)).sort();
const mazeNumbers = levels.flatMap((level) => level.controlled.filter((slot) => slot.source === "maze").map((slot) => slot.value));
const fixedBlueNumbers = [2, 5, 4, 3];
assert([...mazeNumbers, ...fixedBlueNumbers].sort().join(",") === requiredNumbers.join(","), "Collectible number supply does not match all gray Sudoku requirements");

const waterRoute = [[2, 1], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2]];
for (let i = 1; i < waterRoute.length; i += 1) {
  const [a, b] = waterRoute[i - 1], [c, d] = waterRoute[i];
  assert(Math.abs(a - c) + Math.abs(b - d) === 1, `Water route step ${i + 1} is not adjacent`);
}

console.log(JSON.stringify({
  whiteEntrances: levels.length,
  blueEntrances: 5,
  finalCombinedNumber: 3,
  requiredNumbers,
  collectibleNumbers: [...mazeNumbers, ...fixedBlueNumbers].sort(),
  waterRoute,
  keyPiecesPerColour: 4,
}, null, 2));
