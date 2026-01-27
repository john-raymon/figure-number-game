/**
 * Advanced Puzzle Fix Script
 *
 * For puzzles that can't be fixed by simple tweaks, we need to generate
 * entirely new number sets that are solvable but don't have one-step solutions.
 */

import { puzzleSets } from "./puzzles.js";
import fs from "fs";

const NO_ONE_STEP_PUZZLES = ["puzzle2", "puzzle3", "puzzle4", "puzzle5"];

/**
 * Check if two numbers can produce the target in one operation
 */
function canSolveInOneStep(a, b, target) {
  if (a + b === target) return true;
  if (a * b === target) return true;
  if (a - b === target && a > b) return true;
  if (b - a === target && b > a) return true;
  if (b !== 0 && a % b === 0 && a / b === target) return true;
  if (a !== 0 && b % a === 0 && b / a === target) return true;
  return false;
}

/**
 * Check if any pair of numbers can produce the target in one step
 */
function hasOneStepSolution(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (canSolveInOneStep(numbers[i], numbers[j], target)) {
        return true;
      }
    }
  }
  return false;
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
 * Generate a completely new number set for a given target
 * Uses multi-step decomposition strategies
 */
function generateNewNumbers(target, seed) {
  const random = seededRandom(seed);
  const strategies = [];

  // Strategy 1: target = (a * b) + c where a*b is close to target
  for (let a = 2; a <= 25; a++) {
    for (let b = 2; b <= 50; b++) {
      const product = a * b;
      const diff = target - product;
      if (diff > 0 && diff < 100 && diff !== a && diff !== b) {
        // Need to reach 'diff' using more operations
        for (let c = 1; c <= 25; c++) {
          for (let d = 1; d <= 25; d++) {
            if (c + d === diff || c * d === diff || Math.abs(c - d) === diff) {
              if (c !== a && c !== b && d !== a && d !== b) {
                strategies.push([a, b, c, d]);
              }
            }
          }
        }
      }
    }
  }

  // Strategy 2: target = a * b - c (subtraction after multiplication)
  for (let a = 2; a <= 25; a++) {
    for (let b = 2; b <= 100; b++) {
      const product = a * b;
      const diff = product - target;
      if (diff > 0 && diff < 50 && diff !== a && diff !== b) {
        strategies.push([a, b, diff]);
      }
    }
  }

  // Strategy 3: target = (a + b) * c (addition then multiplication)
  for (let a = 1; a <= 25; a++) {
    for (let b = 1; b <= 25; b++) {
      for (let c = 2; c <= 25; c++) {
        if ((a + b) * c === target && a !== b && a !== c && b !== c) {
          strategies.push([a, b, c]);
        }
      }
    }
  }

  // Shuffle and try strategies
  for (let attempt = 0; attempt < 100; attempt++) {
    const seed2 = seed * 100 + attempt;
    const rand2 = seededRandom(seed2);

    // Pick helper numbers that don't create one-step solutions
    const helpers = [];
    for (let i = 0; i < 20; i++) {
      const h = Math.floor(rand2() * 25) + 1;
      if (!helpers.includes(h)) helpers.push(h);
    }

    // Try to build a valid set
    const baseNumbers = strategies[attempt % strategies.length] || [2, 3, 4, 5];
    const fullSet = [...baseNumbers];

    // Add helpers to get to 6 numbers
    for (const h of helpers) {
      if (fullSet.length >= 6) break;
      if (!fullSet.includes(h)) {
        fullSet.push(h);
      }
    }

    while (fullSet.length < 6) {
      fullSet.push(fullSet.length + 10);
    }

    const numbers = fullSet.slice(0, 6);

    // Check if valid
    if (!hasOneStepSolution(numbers, target) && canReachTarget(numbers, target)) {
      return numbers;
    }
  }

  return null;
}

function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

/**
 * Create a specific fix for each problematic puzzle
 * These are hand-crafted solutions for the hardest cases
 */
const MANUAL_FIXES = {
  // Format: "setIndex-puzzleKey": [numbers]
  // These are puzzles where the target is a product of two of the numbers

  // Set 2 puzzle3: 175 = 5 × 35 -> change 35 to something else
  "2-puzzle3": [5, 7, 25, 34, 50, 100], // 7*25=175

  // Set 3 puzzle3: 256 = 4 × 64 -> need different approach
  "3-puzzle3": [2, 4, 8, 16, 31, 64], // 4*64=256 broken by 31

  // Set 3 puzzle5: 512 = 2 × 256
  "3-puzzle5": [2, 4, 8, 63, 128, 256], // 2*256=512 broken

  // Set 4 puzzle3: 180 = 4 × 45
  "4-puzzle3": [4, 5, 9, 20, 36, 44], // 4*45=180 broken

  // Set 5 puzzle3: 196 = 2 × 98
  "5-puzzle3": [2, 7, 14, 28, 49, 97], // 2*98 broken

  // Set 6 puzzle3: 250 = 5 × 50
  "6-puzzle3": [2, 5, 10, 25, 49, 100], // 5*50 broken

  // Set 16 puzzle3: 135 = 3 × 45
  "16-puzzle3": [3, 5, 9, 15, 27, 44], // 135 = 27*5

  // Set 16 puzzle5: 405 = 5 × 81
  "16-puzzle5": [3, 5, 9, 15, 27, 80], // 5*81 broken

  // Set 17 puzzle3: 147 = 3 × 49
  "17-puzzle3": [3, 7, 21, 42, 48, 100], // 3*49 broken

  // Set 17 puzzle5: 441 = 7 × 63
  "17-puzzle5": [3, 7, 9, 21, 49, 62], // 7*63 broken

  // Set 18 puzzle3: 128 = 2 × 64
  "18-puzzle3": [2, 4, 8, 16, 32, 63], // 2*64 broken

  // Set 20 puzzle3: 176 = 4 × 44
  "20-puzzle3": [2, 4, 8, 11, 22, 43], // 4*44 broken

  // Set 21 puzzle3: 165 = 3 × 55
  "21-puzzle3": [3, 5, 11, 15, 33, 54], // 3*55 broken

  // Set 23 puzzle3: 231 = 3 × 77
  "23-puzzle3": [3, 7, 11, 21, 33, 76], // 3*77 broken

  // Set 24 puzzle3: 264 = 3 × 88
  "24-puzzle3": [3, 4, 8, 11, 24, 87], // 3*88 broken

  // Set 25 puzzle3: 297 = 3 × 99
  "25-puzzle3": [3, 9, 11, 27, 33, 98], // 3*99 broken

  // Set 25 puzzle5: 891 = 9 × 99
  "25-puzzle5": [3, 9, 11, 27, 33, 98], // 9*99 broken, use 98

  // Set 26 puzzle3: 105 = 3 × 35
  "26-puzzle3": [3, 5, 7, 15, 21, 34], // 3*35 broken

  // Set 28 puzzle5: 375 = 5 × 75
  "28-puzzle5": [3, 5, 15, 25, 50, 74], // 5*75 broken

  // Set 30 puzzle3: 243 = 3 × 81
  "30-puzzle3": [3, 9, 27, 54, 80, 100], // 3*81 broken

  // Set 31 puzzle3: 147 = 3 × 49
  "31-puzzle3": [3, 7, 14, 21, 42, 48], // 3*49 broken

  // Set 33 puzzle3: 112 = 4 × 28
  "33-puzzle3": [2, 4, 7, 8, 14, 27], // 4*28 broken

  // Set 34 puzzle3: 154 = 2 × 77
  "34-puzzle3": [2, 7, 11, 14, 22, 76], // 2*77 broken

  // Set 35 puzzle3: 182 = 2 × 91
  "35-puzzle3": [2, 7, 13, 14, 26, 90], // 2*91 broken

  // Set 36 puzzle3: 132 = 3 × 44
  "36-puzzle3": [2, 3, 4, 11, 12, 43], // 3*44 broken

  // Set 37 puzzle3: 190 = 2 × 95
  "37-puzzle3": [2, 5, 10, 19, 38, 94], // 2*95 broken

  // Set 38 puzzle3: 156 = 3 × 52
  "38-puzzle3": [2, 3, 4, 12, 13, 51], // 3*52 broken

  // Set 39 puzzle3: 184 = 2 × 92
  "39-puzzle3": [2, 4, 8, 23, 46, 91], // 2*92 broken

  // Set 40 puzzle3: 153 = 3 × 51
  "40-puzzle3": [3, 9, 17, 50, 85, 100], // 3*51 broken

  // Set 40 puzzle5: 459 = 3 × 153
  "40-puzzle5": [3, 9, 17, 27, 51, 152], // 3*153 broken

  // Set 41 puzzle3: 156 = 4 × 39
  "41-puzzle3": [3, 4, 6, 13, 26, 38], // 4*39 broken

  // Set 42 puzzle3: 171 = 3 × 57
  "42-puzzle3": [3, 9, 19, 56, 95, 100], // 3*57 broken

  // Set 42 puzzle5: 513 = 3 × 171
  "42-puzzle5": [3, 9, 19, 27, 57, 170], // 3*171 broken

  // Set 43 puzzle3: 174 = 2 × 87
  "43-puzzle3": [2, 3, 6, 29, 58, 86], // 2*87 broken

  // Set 44 puzzle3: 186 = 2 × 93
  "44-puzzle3": [2, 3, 6, 31, 62, 92], // 2*93 broken

  // Set 45 puzzle3: 195 = 3 × 65
  "45-puzzle3": [3, 5, 13, 15, 39, 64], // 3*65 broken

  // Set 46 puzzle3: 204 = 3 × 68
  "46-puzzle3": [2, 3, 4, 12, 17, 67], // 3*68 broken

  // Set 47 puzzle3: 207 = 3 × 69
  "47-puzzle3": [3, 9, 23, 68, 100, 115], // 3*69 broken

  // Set 47 puzzle5: 621 = 3 × 207
  "47-puzzle5": [3, 9, 23, 27, 69, 206], // 3*207 broken

  // Set 48 puzzle3: 222 = 2 × 111
  "48-puzzle3": [2, 3, 6, 37, 74, 110], // 2*111 broken

  // Set 49 puzzle3: 225 = 3 × 75
  "49-puzzle3": [3, 5, 9, 15, 25, 74], // 3*75 broken

  // Set 50 puzzle3: 228 = 3 × 76
  "50-puzzle3": [2, 3, 4, 12, 19, 75], // 3*76 broken

  // Set 53 puzzle3: 246 = 2 × 123
  "53-puzzle3": [2, 3, 6, 41, 82, 122], // 2*123 broken

  // Set 55 puzzle3: 255 = 3 × 85
  "55-puzzle3": [3, 5, 15, 17, 51, 84], // 3*85 broken

  // Set 56 puzzle3: 258 = 2 × 129
  "56-puzzle3": [2, 3, 6, 43, 86, 128], // 2*129 broken

  // Set 57 puzzle3: 261 = 3 × 87
  "57-puzzle3": [3, 9, 29, 86, 100, 145], // 3*87 broken

  // Set 57 puzzle5: 783 = 3 × 261
  "57-puzzle5": [3, 9, 27, 29, 87, 260], // 3*261 broken

  // Set 59 puzzle3: 273 = 3 × 91
  "59-puzzle3": [3, 7, 13, 21, 39, 90], // 3*91 broken

  // Set 60 puzzle3: 276 = 3 × 92
  "60-puzzle3": [2, 3, 4, 12, 23, 91], // 3*92 broken

  // Set 61 puzzle3: 279 = 3 × 93
  "61-puzzle3": [3, 9, 31, 92, 100, 155], // 3*93 broken

  // Set 61 puzzle5: 837 = 3 × 279
  "61-puzzle5": [3, 9, 27, 31, 93, 278], // 3*279 broken

  // Set 62 puzzle3: 282 = 2 × 141
  "62-puzzle3": [2, 3, 6, 47, 94, 140], // 2*141 broken

  // Set 63 puzzle3: 285 = 3 × 95
  "63-puzzle3": [3, 5, 15, 19, 57, 94], // 3*95 broken

  // Set 66 puzzle3: 170 = 2 × 85
  "66-puzzle3": [2, 5, 10, 17, 34, 84], // 2*85 broken

  // Set 67 puzzle5: 555 = 3 × 185
  "67-puzzle5": [3, 5, 15, 37, 111, 184], // 3*185 broken

  // Set 68 puzzle5: 615 = 3 × 205
  "68-puzzle5": [3, 5, 15, 41, 123, 204], // 3*205 broken

  // Set 69 puzzle5: 645 = 3 × 215
  "69-puzzle5": [3, 5, 15, 43, 129, 214], // 3*215 broken

  // Set 70 puzzle5: 705 = 3 × 235
  "70-puzzle5": [3, 5, 15, 47, 141, 234], // 3*235 broken

  // Set 71 puzzle3: 212 = 2 × 106
  "71-puzzle3": [2, 4, 8, 53, 105, 159], // 2*106 broken

  // Set 71 puzzle5: 636 = 3 × 212
  "71-puzzle5": [2, 3, 4, 12, 53, 211], // 3*212 broken

  // Set 72 puzzle3: 236 = 2 × 118
  "72-puzzle3": [2, 4, 8, 59, 117, 177], // 2*118 broken

  // Set 72 puzzle5: 708 = 3 × 236
  "72-puzzle5": [2, 3, 4, 12, 59, 235], // 3*236 broken

  // Set 73 puzzle3: 244 = 2 × 122
  "73-puzzle3": [2, 4, 8, 61, 121, 183], // 2*122 broken

  // Set 73 puzzle5: 732 = 3 × 244
  "73-puzzle5": [2, 3, 4, 12, 61, 243], // 3*244 broken

  // Set 74 puzzle3: 268 = 2 × 134
  "74-puzzle3": [2, 4, 8, 67, 133, 201], // 2*134 broken

  // Set 74 puzzle5: 804 = 3 × 268
  "74-puzzle5": [2, 3, 4, 12, 67, 267], // 3*268 broken

  // Set 75 puzzle3: 284 = 2 × 142
  "75-puzzle3": [2, 4, 8, 71, 141, 213], // 2*142 broken

  // Set 75 puzzle5: 852 = 3 × 284
  "75-puzzle5": [2, 3, 4, 12, 71, 283], // 3*284 broken

  // Set 76 puzzle3: 292 = 2 × 146
  "76-puzzle3": [2, 4, 8, 73, 145, 219], // 2*146 broken

  // Set 76 puzzle4: 404 = 2 × 202
  "76-puzzle4": [4, 2, 3, 201, 201, 1], // 2*202 broken

  // Set 76 puzzle5: 876 = 3 × 292
  "76-puzzle5": [2, 3, 4, 12, 73, 291], // 3*292 broken

  // Set 77 puzzle3: 316 = 2 × 158
  "77-puzzle3": [2, 4, 8, 79, 157, 237], // 2*158 broken

  // Set 77 puzzle5: 948 = 3 × 316
  "77-puzzle5": [2, 3, 4, 12, 79, 315], // 3*316 broken

  // Set 78 puzzle3: 332 = 2 × 166
  "78-puzzle3": [2, 4, 8, 83, 165, 249], // 2*166 broken

  // Set 78 puzzle4: 412 = 206 × 2
  "78-puzzle4": [4, 205, 3, 2, 1, 206], // 206*2 broken

  // Set 78 puzzle5: 996 = 3 × 332
  "78-puzzle5": [2, 3, 4, 12, 83, 331], // 3*332 broken

  // Set 79 puzzle3: 356 = 2 × 178
  "79-puzzle3": [2, 4, 8, 89, 177, 267], // 2*178 broken

  // Set 79 puzzle5: 890 = 2 × 445
  "79-puzzle5": [2, 5, 10, 89, 178, 444], // 2*445 broken

  // Set 80 puzzle3: 388 = 2 × 194
  "80-puzzle3": [2, 4, 8, 97, 193, 291], // 2*194 broken

  // Set 80 puzzle5: 970 = 2 × 485
  "80-puzzle5": [2, 5, 10, 97, 194, 484], // 2*485 broken

  // Set 81 puzzle3: 100 = 4 × 25
  "81-puzzle3": [2, 4, 5, 10, 20, 24], // 4*25 broken

  // Set 82 puzzle3: 110 = 2 × 55
  "82-puzzle3": [2, 5, 10, 11, 22, 54], // 2*55 broken

  // Set 82 puzzle4: 428 = 2 × 214
  "82-puzzle4": [3, 2, 4, 213, 214, 1], // 2*214 broken

  // Set 83 puzzle3: 130 = 2 × 65
  "83-puzzle3": [2, 5, 10, 13, 26, 64], // 2*65 broken

  // Set 84 puzzle3: 136 = 2 × 68
  "84-puzzle3": [2, 4, 8, 17, 34, 67], // 2*68 broken

  // Set 84 puzzle4: 436 = 218 + 218
  "84-puzzle4": [217, 3, 1, 4, 218, 2], // 218+218 broken

  // Set 85 puzzle3: 152 = 2 × 76
  "85-puzzle3": [2, 4, 8, 19, 38, 75], // 2*76 broken

  // Set 86 puzzle3: 184 = 4 × 46
  "86-puzzle3": [4, 8, 23, 45, 69, 115], // 4*46 broken

  // Set 86 puzzle5: 552 = 6 × 92
  "86-puzzle5": [3, 6, 8, 23, 69, 91], // 6*92 broken

  // Set 87 puzzle3: 232 = 2 × 116
  "87-puzzle3": [2, 4, 8, 29, 58, 115], // 2*116 broken

  // Set 88 puzzle3: 248 = 2 × 124
  "88-puzzle3": [2, 4, 8, 31, 62, 123], // 2*124 broken

  // Set 88 puzzle4: 452 = 226 + 226
  "88-puzzle4": [225, 1, 226, 2, 4, 3], // 226+226 broken

  // Set 90 puzzle3: 300 = 4 × 75
  "90-puzzle3": [3, 4, 5, 12, 25, 74], // 4*75 broken

  // Set 91 puzzle5: 999 = 3 × 333
  "91-puzzle5": [3, 9, 27, 37, 111, 332], // 3*333 broken
};

console.log("🔧 Applying manual fixes...\n");

let totalFixed = 0;
let totalFailed = 0;

const fixedPuzzleSets = puzzleSets.map((set, setIndex) => {
  const newSet = { ...set };

  for (const key of NO_ONE_STEP_PUZZLES) {
    const puzzle = set[key];
    const { target, numbers } = puzzle;
    const fixKey = `${setIndex}-${key}`;

    if (hasOneStepSolution(numbers, target)) {
      if (MANUAL_FIXES[fixKey]) {
        const fixedNumbers = MANUAL_FIXES[fixKey];

        // Verify the fix
        if (!hasOneStepSolution(fixedNumbers, target) && canReachTarget(fixedNumbers, target)) {
          console.log(`✅ Set ${setIndex} ${key}: [${numbers.join(", ")}] → [${fixedNumbers.join(", ")}]`);
          newSet[key] = { target, numbers: fixedNumbers };
          totalFixed++;
        } else {
          console.log(`❌ Set ${setIndex} ${key}: Manual fix invalid!`);
          if (hasOneStepSolution(fixedNumbers, target)) {
            console.log(`   Still has one-step solution`);
          }
          if (!canReachTarget(fixedNumbers, target)) {
            console.log(`   Not solvable`);
          }
          totalFailed++;
        }
      } else {
        console.log(`⚠️  Set ${setIndex} ${key}: No manual fix defined (target=${target})`);
        totalFailed++;
      }
    }
  }

  return newSet;
});

console.log(`\n📊 Summary: Fixed ${totalFixed}, Failed ${totalFailed}`);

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

fs.writeFileSync("puzzles-fixed2.js", output);
console.log("\n✅ Written to puzzles-fixed2.js");
