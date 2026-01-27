/**
 * Puzzle Fix Script
 *
 * Automatically fixes one-step solutions in puzzle2-5 by adjusting numbers.
 * Strategy: For each one-step solution found, adjust one of the numbers by ±1
 * and verify the puzzle is still solvable.
 */

import { puzzleSets } from "./puzzles.js";
import fs from "fs";

const PUZZLE_KEYS = ["puzzle1", "puzzle2", "puzzle3", "puzzle4", "puzzle5"];
const NO_ONE_STEP_PUZZLES = ["puzzle2", "puzzle3", "puzzle4", "puzzle5"];

/**
 * Check if two numbers can produce the target in one operation
 */
function canSolveInOneStep(a, b, target) {
  if (a + b === target) return { type: "add", a, b };
  if (a * b === target) return { type: "mul", a, b };
  if (a - b === target && a > b) return { type: "sub", a, b };
  if (b - a === target && b > a) return { type: "sub", a: b, b: a };
  if (b !== 0 && a % b === 0 && a / b === target) return { type: "div", a, b };
  if (a !== 0 && b % a === 0 && b / a === target) return { type: "div", a: b, b: a };
  return null;
}

/**
 * Find all one-step solutions for a puzzle
 */
function findOneStepSolutions(numbers, target) {
  const solutions = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      const result = canSolveInOneStep(numbers[i], numbers[j], target);
      if (result) {
        solutions.push({ ...result, i, j });
      }
    }
  }
  return solutions;
}

/**
 * Check if any pair of numbers can produce the target in one step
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
 * Try to fix a puzzle by adjusting numbers
 */
function tryFixPuzzle(numbers, target) {
  const solutions = findOneStepSolutions(numbers, target);
  if (solutions.length === 0) return numbers; // Already fixed

  // Try adjusting each number involved in one-step solutions
  for (const sol of solutions) {
    // For multiplication/division, we need to change one of the operands
    // For addition/subtraction, we also change one
    const indicesToTry = [sol.i, sol.j];

    for (const idx of indicesToTry) {
      // Try adjusting by ±1, ±2, etc.
      for (const delta of [-1, 1, -2, 2, -3, 3]) {
        const newNumbers = [...numbers];
        const newVal = numbers[idx] + delta;

        // Skip if new value is 0 or negative
        if (newVal <= 0) continue;

        newNumbers[idx] = newVal;

        // Check if this fixes all one-step solutions AND puzzle is still solvable
        if (!hasOneStepSolution(newNumbers, target) && canReachTarget(newNumbers, target)) {
          return newNumbers;
        }
      }
    }
  }

  // If simple adjustments don't work, try more aggressive changes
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
      const fixedNumbers = tryFixPuzzle(numbers, target);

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
