import { puzzleSets } from "./puzzles.js";

// Check 1: Within each set, are all 3 targets unique?
const setsWithDuplicateTargets = [];
puzzleSets.forEach((set, i) => {
  const targets = [set.easy.target, set.intermediate.target, set.difficult.target];
  const unique = new Set(targets);
  if (unique.size !== 3) {
    setsWithDuplicateTargets.push({ setIndex: i + 1, targets });
  }
});

console.log("=== Sets with duplicate targets within the same set ===");
if (setsWithDuplicateTargets.length === 0) {
  console.log("✅ None found - all sets have 3 unique targets");
} else {
  console.log("❌ Found issues:");
  setsWithDuplicateTargets.forEach((s) => console.log("  Set", s.setIndex, ":", s.targets));
}

// Check 2: For puzzles with same target, are numbers different?
const targetMap = new Map(); // target -> [{setIndex, difficulty, numbers}]
puzzleSets.forEach((set, i) => {
  ["easy", "intermediate", "difficult"].forEach((diff) => {
    const puzzle = set[diff];
    const key = puzzle.target;
    if (!targetMap.has(key)) targetMap.set(key, []);
    targetMap.get(key).push({ setIndex: i + 1, difficulty: diff, numbers: puzzle.numbers });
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
          console.log("  Puzzle 1: Set", puzzles[i].setIndex, puzzles[i].difficulty, puzzles[i].numbers);
          console.log("  Puzzle 2: Set", puzzles[j].setIndex, puzzles[j].difficulty, puzzles[j].numbers);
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
