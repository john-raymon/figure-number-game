import { puzzleSets } from "./puzzles.js";

// DIFFICULTY CONSTRAINTS:
// - Minimum target for puzzle1 and puzzle2 is 40
// - Maximum 3 single-digit numbers per puzzle

console.log("=== Analyzing puzzle difficulty ===\n");

const MIN_TARGET = 40;
const MAX_SINGLE_DIGITS = 3;
const issues = [];

puzzleSets.forEach((set, setIndex) => {
  ["puzzle1", "puzzle2"].forEach((key) => {
    const puzzle = set[key];
    const singleDigitCount = puzzle.numbers.filter((n) => n < 10).length;

    // Check for targets below minimum
    if (puzzle.target < MIN_TARGET) {
      issues.push({
        setIndex: setIndex + 1,
        puzzleKey: key,
        issue: "target too low",
        target: puzzle.target,
        numbers: puzzle.numbers,
        singleDigitCount,
      });
    }

    // Check for too many single-digit numbers
    if (singleDigitCount > MAX_SINGLE_DIGITS) {
      issues.push({
        setIndex: setIndex + 1,
        puzzleKey: key,
        issue: `too many single-digits (max ${MAX_SINGLE_DIGITS})`,
        target: puzzle.target,
        numbers: puzzle.numbers,
        singleDigitCount,
      });
    }
  });
});

if (issues.length === 0) {
  console.log("✅ No difficulty issues found!\n");
} else {
  console.log(`❌ Found ${issues.length} difficulty issues:\n`);
  issues.forEach((issue) => {
    console.log(
      `Set ${issue.setIndex} ${issue.puzzleKey}: ${issue.issue} (target=${issue.target}, singleDigits=${issue.singleDigitCount})`
    );
  });
}

// Also analyze target distribution
console.log("\n=== Target Distribution for puzzle1 and puzzle2 ===\n");

const targetRanges = {
  "10-19": 0,
  "20-29": 0,
  "30-39": 0,
  "40-49": 0,
  "50-59": 0,
  "60-69": 0,
  "70-79": 0,
  "80-89": 0,
  "90-99": 0,
};

puzzleSets.forEach((set) => {
  ["puzzle1", "puzzle2"].forEach((key) => {
    const target = set[key].target;
    const range = `${Math.floor(target / 10) * 10}-${Math.floor(target / 10) * 10 + 9}`;
    if (targetRanges[range] !== undefined) {
      targetRanges[range]++;
    }
  });
});

Object.entries(targetRanges).forEach(([range, count]) => {
  console.log(`${range}: ${count} puzzles`);
});

// Count single-digit numbers across all puzzle1 and puzzle2
console.log("\n=== Single-digit number frequency in puzzle1/puzzle2 ===\n");

const singleDigitCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

puzzleSets.forEach((set) => {
  ["puzzle1", "puzzle2"].forEach((key) => {
    const count = set[key].numbers.filter((n) => n < 10).length;
    singleDigitCounts[count]++;
  });
});

Object.entries(singleDigitCounts).forEach(([count, freq]) => {
  console.log(`${count} single-digit numbers: ${freq} puzzles`);
});
