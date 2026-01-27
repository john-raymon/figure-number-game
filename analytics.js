/**
 * Google Analytics 4 event tracking for Figures game
 *
 * Uses the gtag function already loaded in index.html
 */

/**
 * Track when a puzzle is submitted/completed
 * @param {number} puzzleIndex - Which puzzle (0-4)
 * @param {number} starsEarned - Stars earned (1-3)
 * @param {number} puzzleSetIndex - The daily puzzle set index
 * @param {number} target - The target number for this puzzle
 */
export function trackPuzzleComplete(puzzleIndex, starsEarned, puzzleSetIndex, target) {
  if (typeof gtag !== "function") return;

  gtag("event", "puzzle_complete", {
    puzzle_number: puzzleIndex + 1, // 1-indexed for readability in GA
    stars_earned: starsEarned,
    was_exact_match: starsEarned === 3,
    puzzle_set_index: puzzleSetIndex,
    target_number: target,
  });
}

/**
 * Track when all 5 puzzles are completed for the day
 * @param {number[]} starsEarned - Array of stars earned per puzzle [0,0,0,0,0]
 * @param {number} puzzleSetIndex - The daily puzzle set index
 */
export function trackGameComplete(starsEarned, puzzleSetIndex) {
  if (typeof gtag !== "function") return;

  const totalStars = starsEarned.reduce((acc, val) => acc + val, 0);
  const exactMatches = starsEarned.filter((s) => s === 3).length;

  // Calculate rank based on total stars
  let rank = "beginner";
  if (totalStars >= 15) rank = "genius";
  else if (totalStars >= 13) rank = "amazing";
  else if (totalStars >= 12) rank = "great";
  else if (totalStars >= 9) rank = "nice";
  else if (totalStars >= 6) rank = "solid";
  else if (totalStars >= 3) rank = "moving_up";

  gtag("event", "game_complete", {
    total_stars: totalStars,
    rank_achieved: rank,
    exact_matches: exactMatches,
    puzzle_set_index: puzzleSetIndex,
  });
}

/**
 * Track when a user reaches an exact match (3 stars) on any puzzle
 * This fires immediately when exact match is detected, before submission
 * @param {number} puzzleIndex - Which puzzle (0-4)
 * @param {number} puzzleSetIndex - The daily puzzle set index
 * @param {number} operationsUsed - Number of operations to reach exact match
 */
export function trackExactMatch(puzzleIndex, puzzleSetIndex, operationsUsed) {
  if (typeof gtag !== "function") return;

  gtag("event", "exact_match_achieved", {
    puzzle_number: puzzleIndex + 1,
    puzzle_set_index: puzzleSetIndex,
    operations_used: operationsUsed,
  });
}

/**
 * Track when a user starts playing (first operation of the session)
 * Useful for measuring conversion from page load to engagement
 * @param {number} puzzleSetIndex - The daily puzzle set index
 */
export function trackGameStart(puzzleSetIndex) {
  if (typeof gtag !== "function") return;

  gtag("event", "game_start", {
    puzzle_set_index: puzzleSetIndex,
  });
}

/**
 * Track blocked operations to understand user difficulty
 * @param {string} operationType - "subtract" or "divide"
 * @param {string} reason - "negative_result", "zero_result", or "decimal_result"
 * @param {number} puzzleIndex - Which puzzle (0-4)
 */
export function trackBlockedOperation(operationType, reason, puzzleIndex) {
  if (typeof gtag !== "function") return;

  gtag("event", "blocked_operation", {
    operation_type: operationType,
    block_reason: reason,
    puzzle_number: puzzleIndex + 1,
  });
}

/**
 * Track undo usage to understand user behavior
 * @param {number} puzzleIndex - Which puzzle (0-4)
 * @param {number} operationsUndone - How many operations were on the stack before undo
 */
export function trackUndo(puzzleIndex, operationsUndone) {
  if (typeof gtag !== "function") return;

  gtag("event", "undo_operation", {
    puzzle_number: puzzleIndex + 1,
    operation_count_before_undo: operationsUndone,
  });
}

/**
 * Track puzzle navigation (switching between puzzles)
 * @param {number} fromPuzzle - Puzzle switching from (0-4)
 * @param {number} toPuzzle - Puzzle switching to (0-4)
 */
export function trackPuzzleSwitch(fromPuzzle, toPuzzle) {
  if (typeof gtag !== "function") return;

  gtag("event", "puzzle_switch", {
    from_puzzle: fromPuzzle + 1,
    to_puzzle: toPuzzle + 1,
  });
}
