import fs from "fs";

// Read the original puzzles from backup
const content = fs.readFileSync("./puzzles-backup.js", "utf8");

// Extract the puzzleSets array using a simpler approach
const match = content.match(/export const puzzleSets = \[([\s\S]*?)\];/);
if (!match) {
  console.log("Could not find puzzleSets");
  process.exit(1);
}

// Parse each set manually
const setsText = match[1];
const setBlocks = [];
let depth = 0;
let currentBlock = "";
let inSet = false;

for (let i = 0; i < setsText.length; i++) {
  const char = setsText[i];

  if (char === "{") {
    if (depth === 0) {
      inSet = true;
      currentBlock = "{";
    } else {
      currentBlock += char;
    }
    depth++;
  } else if (char === "}") {
    depth--;
    currentBlock += char;
    if (depth === 0 && inSet) {
      setBlocks.push(currentBlock);
      currentBlock = "";
      inSet = false;
    }
  } else if (inSet) {
    currentBlock += char;
  }
}

console.log("Found", setBlocks.length, "sets");

// Extract targets from each set
function extractPuzzle(block, name) {
  const regex = new RegExp(name + ":\\s*\\{\\s*target:\\s*(\\d+),\\s*numbers:\\s*\\[([^\\]]+)\\]");
  const m = block.match(regex);
  if (m) {
    return {
      target: parseInt(m[1]),
      numbers: m[2].split(",").map((n) => parseInt(n.trim())),
    };
  }
  return null;
}

const existingPuzzles = setBlocks.map((block, i) => ({
  easy: extractPuzzle(block, "easy"),
  intermediate: extractPuzzle(block, "intermediate"),
  difficult: extractPuzzle(block, "difficult"),
}));

console.log("Set 0:", existingPuzzles[0]);
console.log("Starting puzzle2 target generation...");

// Generate unique puzzle2 targets (10-99)
// Must be unique across ALL sets AND avoid the easy target in each set
const usedP2Targets = new Set();
const puzzle2Targets = [];
for (let i = 0; i < 92; i++) {
  const easyTarget = existingPuzzles[i].easy.target;
  // Start from a spread position, then find first unused
  let target = 10 + (i % 90);
  let attempts = 0;
  while ((usedP2Targets.has(target) || target === easyTarget) && attempts < 100) {
    target++;
    if (target > 99) target = 10;
    attempts++;
  }
  usedP2Targets.add(target);
  puzzle2Targets.push(target);
}
console.log("puzzle2 targets done");

// Generate unique puzzle4 targets (100-500)
// Must be unique across ALL sets AND avoid the intermediate target in each set
console.log("Starting puzzle4 target generation...");
const usedP4Targets = new Set();
const puzzle4Targets = [];
for (let i = 0; i < 92; i++) {
  const intTarget = existingPuzzles[i].intermediate.target;
  // Start from a spread position, then find first unused
  let target = 100 + ((i * 4) % 401);
  let attempts = 0;
  while ((usedP4Targets.has(target) || target === intTarget) && attempts < 500) {
    target++;
    if (target > 500) target = 100;
    attempts++;
  }
  usedP4Targets.add(target);
  puzzle4Targets.push(target);
}
console.log("puzzle4 targets done");

console.log("puzzle2 targets (first 10):", puzzle2Targets.slice(0, 10));
console.log("puzzle4 targets (first 10):", puzzle4Targets.slice(0, 10));
console.log("All puzzle2 unique:", new Set(puzzle2Targets).size);
console.log("All puzzle4 unique:", new Set(puzzle4Targets).size);

// Seeded random for reproducible but unique results per set
function seededRandom(seed) {
  const x = Math.sin(seed * 12345.6789) * 10000;
  return x - Math.floor(x);
}

// Generate solvable numbers for a target with set index for variation
function generateNumbers(target, setIndex = 0) {
  const nums = [];
  // Use setIndex to create unique variation for each set
  const seed = target * 1000 + setIndex;
  const rand1 = seededRandom(seed);
  const rand2 = seededRandom(seed + 1);
  const variation = Math.floor(rand1 * 5);

  if (target < 100) {
    // Use different split strategies based on set index
    let a, b;
    if (setIndex % 3 === 0) {
      a = Math.floor(target / 2) + Math.floor(rand1 * 5);
      b = target - a;
    } else if (setIndex % 3 === 1) {
      a = Math.floor(target / 3) + Math.floor(rand1 * 3);
      b = target - a;
    } else {
      a = Math.floor(target * 0.4) + Math.floor(rand1 * 4);
      b = target - a;
    }
    // Ensure we have valid positive numbers that are different
    a = Math.max(1, Math.abs(a));
    b = Math.max(1, Math.abs(b));
    if (a === b) b = b + 1; // Make them different
    nums.push(a, b);

    // Rotate through different helper sets based on setIndex
    const allHelpers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
    const startIdx = setIndex % allHelpers.length;
    for (let i = 0; i < allHelpers.length && nums.length < 6; i++) {
      const h = allHelpers[(startIdx + i) % allHelpers.length];
      if (!nums.includes(h)) nums.push(h);
    }
  } else {
    // Try multiplication first
    let found = false;
    for (let d = 2; d <= 25; d++) {
      if (target % d === 0) {
        const q = target / d;
        if (q <= 100) {
          nums.push(d, q);
          found = true;
          break;
        }
      }
    }

    if (!found) {
      // Addition fallback
      const a = Math.floor(target / 2);
      nums.push(a, target - a);
    }

    const helpers = [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 25];
    for (const h of helpers) {
      if (nums.length >= 6) break;
      if (!nums.includes(h)) nums.push(h);
    }
  }

  // Shuffle
  for (let i = nums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }

  return nums.slice(0, 6);
}

// Build new puzzleSets
console.log("Building new puzzle sets...");
const newSets = [];
for (let i = 0; i < 92; i++) {
  const p = existingPuzzles[i];
  const p2nums = generateNumbers(puzzle2Targets[i], i);
  const p4nums = generateNumbers(puzzle4Targets[i], i);

  newSets.push({
    puzzle1: p.easy,
    puzzle2: { target: puzzle2Targets[i], numbers: p2nums },
    puzzle3: p.intermediate,
    puzzle4: { target: puzzle4Targets[i], numbers: p4nums },
    puzzle5: p.difficult,
  });
}

// Generate output
let output = `// Puzzle sets for Noomer game
// Each set contains 5 puzzles of increasing difficulty
// puzzle1-2: 2-digit targets (10-99)
// puzzle3-4: 3-digit targets (100-500)
// puzzle5: 3-digit target (200-999)

export const puzzleSets = [
`;

for (let i = 0; i < 92; i++) {
  const s = newSets[i];
  output += `  {
    puzzle1: { target: ${s.puzzle1.target}, numbers: [${s.puzzle1.numbers.join(", ")}] },
    puzzle2: { target: ${s.puzzle2.target}, numbers: [${s.puzzle2.numbers.join(", ")}] },
    puzzle3: { target: ${s.puzzle3.target}, numbers: [${s.puzzle3.numbers.join(", ")}] },
    puzzle4: { target: ${s.puzzle4.target}, numbers: [${s.puzzle4.numbers.join(", ")}] },
    puzzle5: { target: ${s.puzzle5.target}, numbers: [${s.puzzle5.numbers.join(", ")}] },
  },
`;
}

output += `];

// Helper functions
export function getPuzzleSet(index) {
  return puzzleSets[index % puzzleSets.length];
}

export function getTotalSets() {
  return puzzleSets.length;
}

// Date-based puzzle selection
// Starting from January 20, 2026, each day gets the next puzzle set
const BASE_DATE = new Date('2026-01-20T00:00:00-05:00'); // Eastern Time

export function getTodaysPuzzleSetIndex() {
  // Get current time in Eastern Time
  const now = new Date();
  const eastern = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  
  // Calculate days since base date
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysSinceBase = Math.floor((eastern - BASE_DATE) / msPerDay);
  
  // Handle negative days (before launch) by returning 0
  if (daysSinceBase < 0) return 0;
  
  // Cycle through puzzle sets
  return daysSinceBase % puzzleSets.length;
}

export function getTodaysPuzzleSet() {
  return getPuzzleSet(getTodaysPuzzleSetIndex());
}
`;

fs.writeFileSync("./puzzles-new.js", output);
console.log("Generated puzzles-new.js with", newSets.length, "sets");
console.log("\nSample set 0:");
console.log(newSets[0]);
