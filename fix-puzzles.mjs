/**
 * Puzzle Fix Script
 *
 * Automatically fixes one-step solutions in puzzle2-5 by adjusting numbers.
 * Strategy: For each one-step solution found, adjust one of the numbers by ±1
 * and verify the puzzle is still solvable.
 *
 * RELAXED RULE: Multiplication where both factors >= 2 AND product is odd is acceptable.
 * (e.g., 3 × 77 = 231 is hard enough to keep, but 2 × 116 = 232 is too easy)
 */

import { puzzleSets } from "./puzzles.js";
import fs from "fs";

const PUZZLE_KEYS = ["puzzle1", "puzzle2", "puzzle3", "puzzle4", "puzzle5"];
const NO_ONE_STEP_PUZZLES = ["puzzle2", "puzzle3", "puzzle4", "puzzle5"];

/**
 * Check if two numbers can produce the target in one operation
 */
function canSolveInOneStep(a, b, target) {
  if (a + b === target) return { type: "add", a, b, target };
  if (a * b === target) return { type: "mul", a, b, target };
  if (a - b === target && a > b) return { type: "sub", a, b, target };
  if (b - a === target && b > a) return { type: "sub", a: b, b: a, target };
  if (b !== 0 && a % b === 0 && a / b === target) return { type: "div", a, b, target };
  if (a !== 0 && b % a === 0 && b / a === target) return { type: "div", a: b, b: a, target };
  return null;
}

/**
 * Check if a one-step solution is "acceptable" (hard enough to keep).
 * Acceptable: Multiplication where both factors >= 2 AND product is odd.
 */
function isAcceptableOneStep(result) {
  if (!result) return true;

  if (result.type === "mul") {
    const bothFactorsAtLeast2 = result.a >= 2 && result.b >= 2;
    const productIsOdd = result.target % 2 !== 0;
    if (bothFactorsAtLeast2 && productIsOdd) {
      return true;
    }
  }
  return false;
}

/**
 * Find all UNACCEPTABLE one-step solutions for a puzzle
 */
function findOneStepSolutions(numbers, target) {
  const solutions = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      const result = canSolveInOneStep(numbers[i], numbers[j], target);
      if (result && !isAcceptableOneStep(result)) {
        solutions.push({ ...result, i, j });
      }
    }
  }
  return solutions;
}

/**
 * Check if any pair of numbers can produce the target in one step (unacceptably)
 */
function hasOneStepSolution(numbers, target) {
  return findOneStepSolutions(numbers, target).length > 0;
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
 * Seeded random number generator for reproducibility
 */
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

/**
 * Generate a completely new number set for a target.
 * Strategy: Build a multi-step solution path.
 */
function generateNewNumbers(target, seed) {
  const rand = seededRandom(seed);

  // Try many different strategies
  for (let attempt = 0; attempt < 200; attempt++) {
    const numbers = [];
    const attemptSeed = seed * 1000 + attempt;
    const r = seededRandom(attemptSeed);

    // Strategy varies by attempt
    const strategy = attempt % 5;

    if (strategy === 0) {
      // Strategy: target = (a * b) + c, where c = d + e or c = d * e
      for (let a = 3; a <= 15; a += 2) {
        // odd numbers only
        for (let b = 3; b <= Math.min(50, Math.floor(target / a)); b += 2) {
          const product = a * b;
          const diff = target - product;
          if (diff > 0 && diff < 100 && diff !== a && diff !== b) {
            // Find ways to make diff
            for (let c = 2; c <= 15; c++) {
              for (let d = 2; d <= 15; d++) {
                if (c + d === diff && c !== a && c !== b && d !== a && d !== b) {
                  const nums = [a, b, c, d];
                  // Add 2 more helper numbers
                  const helpers = [7, 11, 13, 17, 19, 23].filter((h) => !nums.includes(h));
                  nums.push(helpers[Math.floor(r() * helpers.length)]);
                  nums.push(helpers[Math.floor(r() * helpers.length)]);
                  if (!hasOneStepSolution(nums, target) && canReachTarget(nums, target)) {
                    return nums;
                  }
                }
              }
            }
          }
        }
      }
    } else if (strategy === 1) {
      // Strategy: target = a * b - c
      for (let a = 3; a <= 20; a++) {
        for (let b = Math.floor(target / a); b <= Math.floor(target / a) + 5; b++) {
          const product = a * b;
          const diff = product - target;
          if (diff > 0 && diff < 30 && diff !== a && diff !== b) {
            const nums = [a, b, diff];
            const helpers = [5, 7, 9, 11, 13, 17].filter((h) => !nums.includes(h));
            while (nums.length < 6) {
              const h = helpers[Math.floor(r() * helpers.length)];
              if (!nums.includes(h)) nums.push(h);
            }
            if (!hasOneStepSolution(nums, target) && canReachTarget(nums, target)) {
              return nums;
            }
          }
        }
      }
    } else if (strategy === 2) {
      // Strategy: (a + b) * c = target
      for (let c = 3; c <= 20; c++) {
        if (target % c === 0) {
          const sum = target / c;
          for (let a = 3; a < sum; a++) {
            const b = sum - a;
            if (b > 0 && b !== a && b !== c && a !== c) {
              const nums = [a, b, c];
              const helpers = [5, 7, 9, 11, 13, 17, 19].filter((h) => !nums.includes(h));
              while (nums.length < 6) {
                const h = helpers[Math.floor(r() * helpers.length)];
                if (!nums.includes(h)) nums.push(h);
              }
              if (!hasOneStepSolution(nums, target) && canReachTarget(nums, target)) {
                return nums;
              }
            }
          }
        }
      }
    } else if (strategy === 3) {
      // Strategy: a * b + c * d = target (two multiplications added)
      for (let a = 3; a <= 12; a++) {
        for (let b = 3; b <= 15; b++) {
          const p1 = a * b;
          if (p1 < target) {
            const remainder = target - p1;
            for (let c = 3; c <= 12; c++) {
              if (remainder % c === 0) {
                const d = remainder / c;
                if (d > 2 && d < 50 && d !== a && d !== b && d !== c && c !== a && c !== b) {
                  const nums = [a, b, c, d];
                  const helpers = [5, 7, 11, 13].filter((h) => !nums.includes(h));
                  while (nums.length < 6) {
                    const h = helpers[Math.floor(r() * helpers.length)];
                    if (!nums.includes(h)) nums.push(h);
                  }
                  if (!hasOneStepSolution(nums, target) && canReachTarget(nums, target)) {
                    return nums;
                  }
                }
              }
            }
          }
        }
      }
    } else {
      // Strategy: Random with constraints (avoid factors of 2 in pairs)
      const pool = [];
      for (let i = 3; i <= 100; i++) {
        // Avoid including both target/2 and 2
        if (i === 2 && target % 2 === 0) continue;
        if (i === target / 2) continue;
        pool.push(i);
      }

      const nums = [];
      while (nums.length < 6) {
        const n = pool[Math.floor(r() * pool.length)];
        if (!nums.includes(n)) {
          nums.push(n);
        }
      }

      if (!hasOneStepSolution(nums, target) && canReachTarget(nums, target)) {
        return nums;
      }
    }
  }

  return null; // Could not generate
}

/**
 * Try to fix a puzzle by adjusting numbers
 */
function tryFixPuzzle(numbers, target, setIndex, puzzleKey) {
  const solutions = findOneStepSolutions(numbers, target);
  if (solutions.length === 0) return numbers; // Already fixed

  // Try adjusting each number involved in one-step solutions
  for (const sol of solutions) {
    const indicesToTry = [sol.i, sol.j];

    for (const idx of indicesToTry) {
      for (const delta of [-1, 1, -2, 2, -3, 3]) {
        const newNumbers = [...numbers];
        const newVal = numbers[idx] + delta;

        if (newVal <= 0) continue;

        newNumbers[idx] = newVal;

        if (!hasOneStepSolution(newNumbers, target) && canReachTarget(newNumbers, target)) {
          return newNumbers;
        }
      }
    }
  }

  // If simple adjustments don't work, try more aggressive single-number changes
  for (let idx = 0; idx < numbers.length; idx++) {
    for (const delta of [-1, 1, -2, 2, -3, 3, -5, 5, -10, 10]) {
      const newNumbers = [...numbers];
      const newVal = numbers[idx] + delta;

      if (newVal <= 0) continue;

      newNumbers[idx] = newVal;

      if (!hasOneStepSolution(newNumbers, target) && canReachTarget(newNumbers, target)) {
        return newNumbers;
      }
    }
  }

  // If still can't fix, try generating entirely new numbers
  const seed = target * 10000 + setIndex * 100 + (puzzleKey === "puzzle3" ? 1 : puzzleKey === "puzzle4" ? 2 : 3);
  const newNumbers = generateNewNumbers(target, seed);
  if (newNumbers) {
    return newNumbers;
  }

  console.log(`  ⚠️  Could not auto-fix: target=${target}, numbers=[${numbers.join(", ")}]`);
  return numbers; // Return original if we can't fix
}

// Process all puzzle sets
console.log("🔧 Fixing one-step solutions...\n");

let totalFixed = 0;
let totalUnfixed = 0;

const fixedPuzzleSets = puzzleSets.map((set, setIndex) => {
  const newSet = { ...set };

  for (const key of NO_ONE_STEP_PUZZLES) {
    const puzzle = set[key];
    const { target, numbers } = puzzle;

    if (hasOneStepSolution(numbers, target)) {
      const fixedNumbers = tryFixPuzzle(numbers, target, setIndex, key);

      if (!hasOneStepSolution(fixedNumbers, target)) {
        console.log(`✅ Set ${setIndex} ${key}: Fixed [${numbers.join(", ")}] → [${fixedNumbers.join(", ")}]`);
        newSet[key] = { target, numbers: fixedNumbers };
        totalFixed++;
      } else {
        console.log(`❌ Set ${setIndex} ${key}: Could not fix target=${target}`);
        totalUnfixed++;
      }
    }
  }

  return newSet;
});

console.log(`\n📊 Summary: Fixed ${totalFixed}, Unfixed ${totalUnfixed}`);

// Generate the new puzzles.js file
const output = `export const puzzleSets = ${JSON.stringify(fixedPuzzleSets, null, 2)};

/**
 * Get a specific puzzle set by index
 * @param {number} index - The index of the puzzle set (0-based)
 * @returns {Object} The puzzle set object
 */
export function getPuzzleSet(index) {
  return puzzleSets[index % puzzleSets.length];
}

/**
 * Get the total number of puzzle sets
 * @returns {number} Total number of puzzle sets
 */
export function getTotalSets() {
  return puzzleSets.length;
}

/**
 * Get today's puzzle set index based on Eastern Time
 * @returns {number} The puzzle set index for today
 */
export function getTodaysPuzzleSetIndex() {
  // Create a date in Eastern Time
  const now = new Date();
  const eastern = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));

  // Create a reference date (Jan 1, 2025) in Eastern Time
  const referenceDate = new Date("2025-01-01T00:00:00");
  const referenceEastern = new Date(referenceDate.toLocaleString("en-US", { timeZone: "America/New_York" }));

  // Calculate days since reference date
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysSinceReference = Math.floor((eastern - referenceEastern) / msPerDay);

  // Return the puzzle set index (wrapping around if we've gone past the last set)
  return daysSinceReference % puzzleSets.length;
}
`;

fs.writeFileSync("puzzles-fixed.js", output);
console.log("\n✅ Written to puzzles-fixed.js");
console.log("   Review the changes, then rename to puzzles.js if satisfied.");
