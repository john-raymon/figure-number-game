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

// DIFFICULTY CONSTRAINTS for puzzle1 and puzzle2:
// - Minimum target is 40 (prevents overly easy puzzles)
// - Maximum 3 single-digit numbers per puzzle (ensures challenge)
const MIN_EASY_TARGET = 40;
const MAX_SINGLE_DIGITS = 3;

// Generate unique puzzle2 targets (40-99) - raised from 10-99 for difficulty
// Must be unique across ALL sets AND avoid the easy target in each set
const usedP2Targets = new Set();
const puzzle2Targets = [];
for (let i = 0; i < 92; i++) {
  const easyTarget = existingPuzzles[i].easy.target;
  // Start from 40, spread across 40-99 range (60 possible values)
  let target = MIN_EASY_TARGET + (i % 60);
  let attempts = 0;
  while ((usedP2Targets.has(target) || target === easyTarget) && attempts < 100) {
    target++;
    if (target > 99) target = MIN_EASY_TARGET;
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
// DIFFICULTY CONSTRAINT: Limit single-digit numbers to MAX_SINGLE_DIGITS (3) for all easy puzzles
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

    // Count how many single-digit numbers we have so far
    const currentSingleDigits = nums.filter((n) => n < 10).length;
    const allowedSingleDigits = MAX_SINGLE_DIGITS - currentSingleDigits;

    // Use double-digit helpers first, then single-digit only if we have room
    const doubleDigitHelpers = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];
    const singleDigitHelpers = [2, 3, 4, 5, 6, 7, 8, 9];

    // Fill with double-digit helpers first
    const startIdx = setIndex % doubleDigitHelpers.length;
    for (let i = 0; i < doubleDigitHelpers.length && nums.length < 6; i++) {
      const h = doubleDigitHelpers[(startIdx + i) % doubleDigitHelpers.length];
      if (!nums.includes(h)) nums.push(h);
    }

    // Only add single-digit helpers if we have room and need more numbers
    let addedSingleDigits = 0;
    for (let i = 0; nums.length < 6 && addedSingleDigits < allowedSingleDigits; i++) {
      const h = singleDigitHelpers[(setIndex + i) % singleDigitHelpers.length];
      if (!nums.includes(h)) {
        nums.push(h);
        addedSingleDigits++;
      }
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

// Track all used puzzle targets to avoid duplicates
const allUsedTargets = new Map(); // target -> Set of sorted number strings

// Helper to get sorted number key for duplicate detection
function getNumbersKey(numbers) {
  return numbers
    .slice()
    .sort((a, b) => a - b)
    .join(",");
}

// Generate a new target for puzzle1 if the original is too low
// Must also avoid puzzle2 target for the same set
// Also checks if a unique number set can be generated
function getValidPuzzle1Target(originalTarget, setIndex, puzzle2Target) {
  // Helper to check if target can have unique numbers
  function canHaveUniqueNumbers(target, offset) {
    const nums = generateNumbers(target, setIndex + offset);
    const key = getNumbersKey(nums);
    if (!allUsedTargets.has(target)) return true;
    // Check if we can find any unique set with reasonable attempts
    for (let i = 1; i <= 10; i++) {
      const testNums = generateNumbers(target, setIndex + offset + i * 100);
      const testKey = getNumbersKey(testNums);
      if (!allUsedTargets.get(target).has(testKey)) return true;
    }
    return false;
  }

  // If target is already >= 40 and not equal to puzzle2 target, try to use it
  if (originalTarget >= MIN_EASY_TARGET && originalTarget !== puzzle2Target) {
    // Check if we can generate unique numbers for this target
    if (canHaveUniqueNumbers(originalTarget, 100)) {
      return originalTarget;
    }
    // Otherwise fall through to find a new target
  }

  // Generate a new target in the 40-99 range that doesn't conflict
  let target = MIN_EASY_TARGET + ((setIndex * 7) % 60);
  let attempts = 0;
  while (
    (target === puzzle2Target || usedP2Targets.has(target) || !canHaveUniqueNumbers(target, 100)) &&
    attempts < 100
  ) {
    target++;
    if (target > 99) target = MIN_EASY_TARGET;
    attempts++;
  }
  return target;
}

// Generate unique numbers that don't match any existing puzzle with the same target
function generateUniqueNumbers(target, setIndex, baseOffset = 0) {
  let numbers = generateNumbers(target, setIndex + baseOffset);
  let key = getNumbersKey(numbers);

  // Check if this exact number set exists for this target
  if (allUsedTargets.has(target)) {
    let offset = 1;
    while (allUsedTargets.get(target).has(key) && offset < 50) {
      numbers = generateNumbers(target, setIndex + baseOffset + offset * 100);
      key = getNumbersKey(numbers);
      offset++;
    }
  }

  // Register this number set
  if (!allUsedTargets.has(target)) {
    allUsedTargets.set(target, new Set());
  }
  allUsedTargets.get(target).add(key);

  return numbers;
}

// Pre-register all existing puzzles that will be kept (puzzle3, puzzle5)
// This ensures new puzzles don't accidentally duplicate their number sets
for (let i = 0; i < 92; i++) {
  const p = existingPuzzles[i];

  // Register puzzle3 (intermediate)
  if (!allUsedTargets.has(p.intermediate.target)) {
    allUsedTargets.set(p.intermediate.target, new Set());
  }
  allUsedTargets.get(p.intermediate.target).add(getNumbersKey(p.intermediate.numbers));

  // Register puzzle5 (difficult)
  if (!allUsedTargets.has(p.difficult.target)) {
    allUsedTargets.set(p.difficult.target, new Set());
  }
  allUsedTargets.get(p.difficult.target).add(getNumbersKey(p.difficult.numbers));

  // Register puzzle1 (easy) only if it will be kept as-is
  const singleDigitCount = p.easy.numbers.filter((n) => n < 10).length;
  const puzzle2Target = puzzle2Targets[i];
  if (p.easy.target >= MIN_EASY_TARGET && singleDigitCount <= MAX_SINGLE_DIGITS && p.easy.target !== puzzle2Target) {
    if (!allUsedTargets.has(p.easy.target)) {
      allUsedTargets.set(p.easy.target, new Set());
    }
    allUsedTargets.get(p.easy.target).add(getNumbersKey(p.easy.numbers));
  }
}

// PHASE 1: Generate puzzle2 and puzzle4 numbers first (these have priority)
// This ensures their number sets are registered before puzzle1 regeneration
const puzzle2Data = [];
const puzzle4Data = [];
for (let i = 0; i < 92; i++) {
  const p2nums = generateUniqueNumbers(puzzle2Targets[i], i, 0);
  const p4nums = generateUniqueNumbers(puzzle4Targets[i], i, 200);
  puzzle2Data.push({ target: puzzle2Targets[i], numbers: p2nums });
  puzzle4Data.push({ target: puzzle4Targets[i], numbers: p4nums });
}

// PHASE 2: Generate puzzle1 (may regenerate with new numbers)
const newSets = [];
for (let i = 0; i < 92; i++) {
  const p = existingPuzzles[i];
  const puzzle2Target = puzzle2Targets[i];

  // Get valid puzzle1 - regenerate if target is too low or has too many single digits
  let puzzle1;
  const originalP1Target = p.easy.target;
  const singleDigitCount = p.easy.numbers.filter((n) => n < 10).length;

  if (
    originalP1Target < MIN_EASY_TARGET ||
    singleDigitCount > MAX_SINGLE_DIGITS ||
    originalP1Target === puzzle2Target
  ) {
    // Regenerate puzzle1 with a valid target
    const newTarget = getValidPuzzle1Target(originalP1Target, i, puzzle2Target);
    const numbers = generateUniqueNumbers(newTarget, i, 100);
    puzzle1 = { target: newTarget, numbers };
  } else {
    puzzle1 = p.easy;
    // Already registered in pre-registration phase
  }

  newSets.push({
    puzzle1: puzzle1,
    puzzle2: puzzle2Data[i],
    puzzle3: p.intermediate,
    puzzle4: puzzle4Data[i],
    puzzle5: p.difficult,
  });
}

// Generate output
let output = `// Puzzle sets for Figure game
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
