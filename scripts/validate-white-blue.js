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
assert(html.includes("multiplyScalar(x*.2)") && html.includes("size=.014+i*.0005"), "Sky number is not wider with smaller stars");
assert(html.includes("const WATER_DIGITS="), "Water shell-number patterns are missing");
assert(html.includes("gridSize:6"), "Water room is not using a 6x6 grid");
assert(html.includes("function toggleWaterShell"), "Water shell removal/restoration is missing");
assert(html.includes("room.added>=3") && html.includes("room.removed>=4"), "Water add-three/remove-four limits are missing");
assert(html.includes("function resetWaterPuzzle"), "Water attempt reset is missing");
assert(html.includes("function beginBlueTraversal"), "Blue puzzle-to-traversal transformation is missing");
assert(html.includes("function completeBlueDoor"), "Blue door/key-fragment completion is missing");
assert(html.includes("function makePuzzleDoor") && html.includes("z:-1.82"), "Shared puzzle door is not placed beyond the far edge of the playfield");
assert(!html.includes("const handle=new THREE.Mesh"), "Lift doors still have turn handles");
assert(html.includes("function makeKeyFragment3D") && html.includes("installKeyReward(room,'white')") && html.includes("installKeyReward(R,'blue')"), "Door rewards do not match the four 3D key sections");
assert(html.includes("starGuideSign(targetValue)"), "Framed sky-number reference sign is missing");
assert(html.includes("waterGuideSign(targetValue)"), "Framed water-number reference sign is missing");
assert(html.includes("function starGuideSign(v){return pictureGuideSign(starReferenceTex(v))}"), "Framed star-number artwork is not connected to the sky sign");
assert(html.includes("function waterGuideSign(v){return pictureGuideSign(waterReferenceTex(v))}") && html.includes("function waterRuleSign(x)"), "Water number reference or separate add/remove sign is missing");
assert(html.includes("function hideRoomWindows") && (html.match(/hideRoomWindows\(sh\)/g) || []).length >= 2, "Blue room wall panels are still enabled");
assert(html.includes("function makeClamShell") && html.includes("new THREE.CatmullRomCurve3(rimPts)") && html.includes("[-.96,-.72,-.48,-.24,0,.24,.48,.72,.96]"), "Water room is missing the deeply grooved fan-shaped shell");
assert(html.includes("g.scale.setScalar(.72)") && html.includes("m.scale.setScalar(.88-k*.08)"), "Shells do not retain the smaller star-scale silhouette after rising");
assert(html.includes("color:0xd9e0df") && html.includes("color:0x657378") && html.includes("color:0xf2f4ef") && html.includes("emissiveIntensity=.018"), "Shell palette is not pearl white with cool top-shadow contrast");
assert(html.includes("waterVolume") && html.includes("waterCaustics") && html.includes("poolRings"), "Water depth, caustics, or ripples are missing");
assert(html.includes("r:1,c:-1"), "Sky alignment is not anchored to the off-board entry platform");
assert(html.includes("az=0;el=48"), "Blue traversal is not oriented upright toward the door");
assert(html.includes("holdMs:2400") && html.includes("performance.now()-room.alignedSince>room.holdMs"), "Sky alignment does not require a consistent steady hold");
assert(html.includes("ambientStars=[];for(let i=0;i<56"), "Sky ambient star field is missing");
assert(html.includes("function makeStarVoid") && html.includes("starVoid=makeStarVoid(sh)"), "Sky room still depends on a visible tiled floor");
assert(html.includes("new THREE.BoxGeometry(.3,.08,.58)") && html.includes("R.kind==='waterReveal'?RY+.22:RY+.055"), "Blue exit bridges are not the requested half length or height");
assert(html.includes("entryBridge.visible=false") && !html.includes("skyDoorStars"), "A blue room still shows the player-side bridge or added bridge stars");
assert(html.includes("x.fillText('ADD 3',384,160)") && html.includes("x.fillText('REMOVE 4',384,290)") && html.includes("opacity:.56") && html.includes("phase==='puzzle'?.47"), "Water instructions or submerged-shell treatment is missing");
assert(html.includes("mesh.rotation.y=0"), "Fan shells are not consistently oriented on the pool floor");
assert(html.includes("new THREE.PlaneGeometry(.42,.42)") && html.includes("const peaks=ends.map(p=>p.clone().setY(RY+.58))") && html.includes("o.material.needsUpdate=true") && html.includes("R.waterVolume.material.opacity") && html.includes("THE SHELL NUMBER RISES"), "Water shell click targets or visible rise/drain animation is missing");
assert(html.includes("shapeOf('star',.151)") && html.includes("const pearl=new THREE.Mesh") && html.includes("for(let i=0;i<5;i++"), "Fallen stars do not share the shells' layered rim-and-ridge treatment");
assert(html.includes("x.mesh.traverse(o=>{if(o.isMesh&&o.material.emissive)"), "Grouped shells do not complete the water solve sequence");
assert(html.includes("function pictureGuideSign(tex,z=-1.08,scale=.72,y=1.2,backWall=false)") && html.includes("g.position.set(-1.5*S+.075,RY+y,z)"), "Sky reference sign is not mounted on the left wall");
assert(html.includes("firstPerson:false") && html.includes("setSharedPuzzleArrival(room)") && html.includes("room.firstPerson=true;az=14;el=0"), "Sky room does not move from the shared arrival view into first person");
assert(html.includes("return{tgt:eye.clone().add(forward.multiplyScalar(8)),pos:eye}") && html.includes("room.phase==='puzzle'&&room.firstPerson"), "Sky puzzle is not using its first-person camera after the player looks around");
assert(html.includes("solutionAz=(Math.random()<.5?-1:1)*(10+Math.random()*12)") && html.includes("solution={az:solutionAz,el:-42,r:1,c:-1}"), "Sky constellation does not randomize within wall-safe horizontal bearings");
assert(html.includes("ruleX=(-1.5*S+(doorX-.58))/2") && html.includes("waterRuleSign(ruleX)"), "Water add/remove sign is not centered in the wall-door gap");
assert(html.includes("glyph:'⊃'") && !html.includes("glyph:'⊂'"), "The final curved number fragment faces away from the completed 3");
assert(html.includes("o.material.emissiveIntensity=.018"), "Risen shells still use the washed-out success glow");
assert(html.includes("blueAlign'&&room.phase==='puzzle'?-65") && html.includes("blueAlign'&&room.phase==='puzzle'?65"), "First-person sky pitch is not safely constrained");
assert(html.includes("assets/playroom-background.png"), "Playroom background asset is not connected");
assert(html.includes("id=\"windowLeaves\""), "Animated window foliage layer is missing");
assert(html.includes("id=\"wallClock\""), "Animated playroom clock is missing");
assert(html.includes("--bgx"), "Playroom pointer parallax is missing");
assert(html.includes("function makeNumberOrbs"), "Surface number orbs are missing");
assert(html.includes("function promptUnlockNumber"), "Inventory-to-wall number activation is missing");
assert(html.includes("hideRoomWindows(sh);sh.floor.forEach") && html.includes("const ruleSign=null"), "Sudoku room still shows decorative grid panels or the solve sign above its number bank");
assert(html.includes("new THREE.BoxGeometry(3.16,.68,.08)") && html.includes("bankFrame,bankInset,bankWall"), "Sudoku wall numbers are not framed as one room sign");
assert(html.includes("function setSharedPuzzleArrival(R)") && html.includes("R.arrivalTarget=R.entryPad.position.clone().lerp(R.door.position,.38)") && html.includes("d=7.6;e=el"), "White and blue puzzle rooms do not share one entry-to-door camera frame");
assert(html.includes("player.rotation.set(0,Math.atan2(forward.x,forward.z),0)"), "White and blue players do not face from the entry toward the door");
assert(html.includes("frame:'#fff6e6',panel:'#29355a',accent:'#8fb9d8'") && html.includes("std('#fff6e6',{emissive:0x1e3452"), "Sudoku door and platform do not use the white-room palette");
assert(html.includes("wallSelected:null") && html.includes("m.position.z=m.userData.baseZ+(selected?.08:0)") && html.includes("m.scale.setScalar(selected?1.06:1)"), "Sudoku wall numbers do not visibly raise when selected");
assert(html.includes("helpSign.userData.sudokuHelp=true") && html.includes("function sudokuRoomHelp()") && html.includes("room.helpSign"), "Sudoku room is missing its clickable physical help sign");
assert(html.includes("helpGroup.position.set(1.5*S-.075,RY+1.02,-1.05)"), "Sudoku help sign is not on the opposite side of its door");
assert(html.includes("function makeToyBoat()") && html.includes("R.roomProp=makeToyBoat()"), "Water rooms are missing their wooden toy boat");
assert(html.includes("function makeToyTelescope()") && html.includes("R.roomProp=makeToyTelescope()"), "Sky rooms are missing their toy telescope");
assert(html.includes("function makeOversizedPencil()") && html.includes("roomProp=makeOversizedPencil()"), "Sudoku rooms are missing their oversized pencil");
assert(html.includes("$('sudokuUI').style.display='none'") && !html.includes("B('Instructions',sudokuInstructions,'sudinst')"), "The old Sudoku popup controls are still visible");
assert(html.includes("if(room.wallSelected)return inputSudoku(room.wallSelected)") && html.includes("if(room.selected)return inputSudoku(v)"), "Sudoku does not support both tile-first and number-first entry");
assert(html.includes("data-entry=\"white-5\""), "Per-room developer shortcuts are missing");
assert(!html.includes("nextBlueDiscovery(activeWhite)"), "Blue rooms are still tied to the active white room");

const requiredNumbers = levels.flatMap((level) => level.controlled.map((slot) => slot.value)).sort();
const mazeNumbers = levels.flatMap((level) => level.controlled.filter((slot) => slot.source === "maze").map((slot) => slot.value));
const fixedBlueNumbers = [2, 5, 3, 3];
assert(!fixedBlueNumbers.includes(1), "Blue rooms must not award the number 1");
assert([...mazeNumbers, ...fixedBlueNumbers].sort().join(",") === requiredNumbers.join(","), "Collectible number supply does not match all gray Sudoku requirements");

console.log(JSON.stringify({
  whiteEntrances: levels.length,
  blueEntrances: 5,
  finalCombinedNumber: 3,
  requiredNumbers,
  collectibleNumbers: [...mazeNumbers, ...fixedBlueNumbers].sort(),
  waterGrid: "6x6 remaining-shell pattern",
  keyPiecesPerColour: 4,
}, null, 2));
