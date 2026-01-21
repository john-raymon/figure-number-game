import { puzzleSets } from "./puzzles.js";

const PUZZLE_KEYS = ["puzzle1", "puzzle2", "puzzle3", "puzzle4", "puzzle5"];

// Check 1: Within each set, are all 5 targets unique?
const setsWithDuplicateTargets = [];
puzzleSets.forEach((set, i) => {
  const targets = PUZZLE_KEYS.map((key) => set[key].target);
  const unique = new Set(targets);
  if (unique.size !== 5) {
    setsWithDuplicateTargets.push({ setIndex: i + 1, targets });
  }
});

console.log("=== Sets with duplicate targets within the same set ===");
if (setsWithDuplicateTargets.length === 0) {
  console.log("✅ None found - all sets have 5 unique targets");
} else {
  console.log("❌ Found issues:");
  setsWithDuplicateTargets.forEach((s) => console.log("  Set", s.setIndex, ":", s.targets));
}

// Check 2: For puzzles with same target, are numbers different?
const targetMap = new Map(); // target -> [{setIndex, puzzleKey, numbers}]
puzzleSets.forEach((set, i) => {
  PUZZLE_KEYS.forEach((key) => {
    const puzzle = set[key];
    const target = puzzle.target;
    if (!targetMap.has(target)) targetMap.set(target, []);
    targetMap.get(target).push({ setIndex: i + 1, puzzleKey: key, numbers: puzzle.numbers });
  });
});

console.log("\n=== Puzzles sharing the same target ===");
let duplicateTargetCount = 0;
let identicalNumbersFound = false;

targetMap.forEach((puzzles, target) => {
  if (puzzles.length > 1) {
    duplicateTargetCount++;
    // Check if any two have identical numbers
    for (let i = 0; i < puzzles.length; i++) {
      for (let j = i + 1; j < puzzles.length; j++) {
        const nums1 = puzzles[i].numbers
          .slice()
          .sort((a, b) => a - b)
          .join(",");
        const nums2 = puzzles[j].numbers
          .slice()
          .sort((a, b) => a - b)
          .join(",");
        if (nums1 === nums2) {
          console.log("❌ Identical puzzle found!");
          console.log("  Target:", target);
          console.log("  Puzzle 1: Set", puzzles[i].setIndex, puzzles[i].puzzleKey, puzzles[i].numbers);
          console.log("  Puzzle 2: Set", puzzles[j].setIndex, puzzles[j].puzzleKey, puzzles[j].numbers);
          identicalNumbersFound = true;
        }
      }
    }
  }
});

console.log("Targets appearing in multiple puzzles:", duplicateTargetCount);
if (!identicalNumbersFound) {
  console.log("✅ All puzzles with same target have different numbers");
}

// Check 3: Verify solvability of puzzle2 and puzzle4 (the new puzzles)
console.log("\n=== Solvability Check (puzzle2 and puzzle4 only) ===");

// Simple solvability check - can we reach target using +, -, *, / ?
function canReachTarget(numbers, target, depth = 0) {
  if (numbers.some((n) => n === target)) return true;
  if (numbers.length < 2 || depth > 5) return false;

  for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
      if (i === j) continue;
      const a = numbers[i],
        b = numbers[j];
      const remaining = numbers.filter((_, k) => k !== i && k !== j);

      // Try all operations
      const results = [a + b, a * b];
      if (a > b) results.push(a - b);
      if (b !== 0 && a % b === 0) results.push(a / b);

      for (const result of results) {
        if (result === target) return true;
        if (canReachTarget([...remaining, result], target, depth + 1)) return true;
      }
    }
  }
  return false;
}

let unsolvableCount = 0;
puzzleSets.forEach((set, i) => {
  for (const key of ["puzzle2", "puzzle4"]) {
    const puzzle = set[key];
    if (!canReachTarget(puzzle.numbers, puzzle.target)) {
      console.log(`❌ Set ${i + 1} ${key}: Cannot reach ${puzzle.target} with ${puzzle.numbers}`);
      unsolvableCount++;
    }
  }
});

if (unsolvableCount === 0) {
  console.log("✅ All puzzle2 and puzzle4 puzzles are solvable");
} else {
  console.log(`Found ${unsolvableCount} unsolvable puzzles`);
}

console.log("\n=== Summary ===");
console.log("Total sets:", puzzleSets.length);
console.log("Total puzzles:", puzzleSets.length * 5);
