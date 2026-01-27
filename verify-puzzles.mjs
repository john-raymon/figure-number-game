import { puzzleSets } from "./puzzles.js";

const PUZZLE_KEYS = ["puzzle1", "puzzle2", "puzzle3", "puzzle4", "puzzle5"];

// Target ranges for each puzzle position
const TARGET_RANGES = {
  puzzle1: { min: 40, max: 99 },
  puzzle2: { min: 40, max: 99 },
  puzzle3: { min: 100, max: 500 },
  puzzle4: { min: 100, max: 500 },
  puzzle5: { min: 200, max: 999 },
};

// Puzzles that should NOT have one-step solutions
const NO_ONE_STEP_PUZZLES = ["puzzle2", "puzzle3", "puzzle4", "puzzle5"];

// Puzzles with single-digit constraint (max 3 single-digit numbers)
const SINGLE_DIGIT_CONSTRAINT_PUZZLES = ["puzzle1", "puzzle2"];

/**
 * Check if two numbers can produce the target in one operation.
 * Returns an object with details about the operation, or null if no one-step solution.
 */
function canSolveInOneStep(a, b, target) {
  if (a + b === target) return { op: "add", a, b, target, str: `${a} + ${b} = ${target}` };
  if (a * b === target) return { op: "mul", a, b, target, str: `${a} × ${b} = ${target}` };
  if (a - b === target && a > b) return { op: "sub", a, b, target, str: `${a} - ${b} = ${target}` };
  if (b - a === target && b > a) return { op: "sub", a: b, b: a, target, str: `${b} - ${a} = ${target}` };
  if (b !== 0 && a % b === 0 && a / b === target) return { op: "div", a, b, target, str: `${a} ÷ ${b} = ${target}` };
  if (a !== 0 && b % a === 0 && b / a === target)
    return { op: "div", a: b, b: a, target, str: `${b} ÷ ${a} = ${target}` };
  return null;
}

/**
 * Check if a one-step solution is "acceptable" (hard enough to keep).
 *
 * Acceptable: Multiplication where both factors >= 2 AND product is odd.
 * This means something like 3 × 77 = 231 is okay (harder to spot),
 * but 2 × 116 = 232 is NOT okay (doubling is too easy).
 */
function isAcceptableOneStep(result) {
  if (!result) return true; // No one-step solution is always acceptable

  if (result.op === "mul") {
    const bothFactorsAtLeast2 = result.a >= 2 && result.b >= 2;
    const productIsOdd = result.target % 2 !== 0;

    // Acceptable if: both factors >= 2 AND product is odd (implies both factors are odd)
    if (bothFactorsAtLeast2 && productIsOdd) {
      return true;
    }
  }

  // All other one-step solutions (add, sub, div, or mul with factor < 2 or even product) are NOT acceptable
  return false;
}

/**
 * Check if any pair of numbers can produce the target in one step.
 * Returns the first unacceptable one-step solution found, or null if none.
 */
function hasOneStepSolution(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      const result = canSolveInOneStep(numbers[i], numbers[j], target);
      if (result && !isAcceptableOneStep(result)) {
        return result.str;
      }
    }
  }
  return null;
}

/**
 * Check if the target is reachable using recursive backtracking
 */
function canReachTarget(numbers, target, depth = 0) {
  if (numbers.some((n) => n === target)) return true;
  if (numbers.length < 2 || depth > 5) return false;

  for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
      if (i === j) continue;
      const a = numbers[i],
        b = numbers[j];
      const remaining = numbers.filter((_, k) => k !== i && k !== j);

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

/**
 * Count single-digit numbers in an array
 */
function countSingleDigitNumbers(numbers) {
  return numbers.filter((n) => n >= 1 && n <= 9).length;
}

console.log("🔍 Verifying puzzle sets...\n");

// Check 1: Within each set, are all 5 targets unique?
console.log("=== Check 1: Unique targets within each set ===");
const setsWithDuplicateTargets = [];
puzzleSets.forEach((set, i) => {
  const targets = PUZZLE_KEYS.map((key) => set[key].target);
  const unique = new Set(targets);
  if (unique.size !== 5) {
    setsWithDuplicateTargets.push({ setIndex: i, targets });
  }
});

if (setsWithDuplicateTargets.length === 0) {
  console.log("✅ All sets have 5 unique targets");
} else {
  console.log("❌ Found issues:");
  setsWithDuplicateTargets.forEach((s) => console.log("  Set", s.setIndex, ":", s.targets));
}

// Check 2: For puzzles with same target, are numbers different?
console.log("\n=== Check 2: Different numbers for same target ===");
const targetMap = new Map();
puzzleSets.forEach((set, i) => {
  PUZZLE_KEYS.forEach((key) => {
    const puzzle = set[key];
    const target = puzzle.target;
    if (!targetMap.has(target)) targetMap.set(target, []);
    targetMap.get(target).push({ setIndex: i, puzzleKey: key, numbers: puzzle.numbers });
  });
});

let identicalNumbersFound = false;
targetMap.forEach((puzzles, target) => {
  if (puzzles.length > 1) {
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

if (!identicalNumbersFound) {
  console.log("✅ All puzzles with same target have different numbers");
}

// Check 3: Target ranges
console.log("\n=== Check 3: Target ranges ===");
let rangeErrors = [];
puzzleSets.forEach((set, setIndex) => {
  PUZZLE_KEYS.forEach((key) => {
    const puzzle = set[key];
    const range = TARGET_RANGES[key];
    if (puzzle.target < range.min || puzzle.target > range.max) {
      rangeErrors.push(`Set ${setIndex} ${key}: target ${puzzle.target} outside [${range.min}-${range.max}]`);
    }
  });
});

if (rangeErrors.length === 0) {
  console.log("✅ All targets within valid ranges");
} else {
  console.log("❌ Found range errors:");
  rangeErrors.forEach((e) => console.log("  " + e));
}

// Check 4: Single-digit constraint
console.log("\n=== Check 4: Single-digit constraint (max 3) ===");
let singleDigitErrors = [];
puzzleSets.forEach((set, setIndex) => {
  SINGLE_DIGIT_CONSTRAINT_PUZZLES.forEach((key) => {
    const puzzle = set[key];
    const count = countSingleDigitNumbers(puzzle.numbers);
    if (count > 3) {
      singleDigitErrors.push(`Set ${setIndex} ${key}: has ${count} single-digit numbers`);
    }
  });
});

if (singleDigitErrors.length === 0) {
  console.log("✅ All puzzle1/puzzle2 have max 3 single-digit numbers");
} else {
  console.log("❌ Found single-digit errors:");
  singleDigitErrors.forEach((e) => console.log("  " + e));
}

// Check 5: No one-step solutions for puzzle2-5
console.log("\n=== Check 5: No one-step solutions (puzzle2-5) ===");
let oneStepErrors = [];
puzzleSets.forEach((set, setIndex) => {
  NO_ONE_STEP_PUZZLES.forEach((key) => {
    const puzzle = set[key];
    const oneStep = hasOneStepSolution(puzzle.numbers, puzzle.target);
    if (oneStep) {
      oneStepErrors.push(`Set ${setIndex} ${key}: ${oneStep}`);
    }
  });
});

if (oneStepErrors.length === 0) {
  console.log("✅ No one-step solutions found in puzzle2-5");
} else {
  console.log(`❌ Found ${oneStepErrors.length} one-step solutions:`);
  oneStepErrors.forEach((e) => console.log("  " + e));
}

// Check 6: Solvability
console.log("\n=== Check 6: Solvability ===");
let unsolvableErrors = [];
puzzleSets.forEach((set, setIndex) => {
  PUZZLE_KEYS.forEach((key) => {
    const puzzle = set[key];
    if (!canReachTarget(puzzle.numbers, puzzle.target)) {
      unsolvableErrors.push(
        `Set ${setIndex} ${key}: Cannot reach ${puzzle.target} with [${puzzle.numbers.join(", ")}]`
      );
    }
  });
});

if (unsolvableErrors.length === 0) {
  console.log("✅ All puzzles are solvable");
} else {
  console.log("❌ Found unsolvable puzzles:");
  unsolvableErrors.forEach((e) => console.log("  " + e));
}

// Summary
console.log("\n=== Summary ===");
console.log("Total sets:", puzzleSets.length);
console.log("Total puzzles:", puzzleSets.length * 5);

const totalErrors =
  setsWithDuplicateTargets.length +
  (identicalNumbersFound ? 1 : 0) +
  rangeErrors.length +
  singleDigitErrors.length +
  oneStepErrors.length +
  unsolvableErrors.length;

if (totalErrors === 0) {
  console.log("\n✅ All checks passed!");
  process.exit(0);
} else {
  console.log(`\n❌ Total errors: ${totalErrors}`);
  process.exit(1);
}
