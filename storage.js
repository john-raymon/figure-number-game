/**
 * Local Storage Persistence for Figure Game
 *
 * Handles saving and loading game state with:
 * - Versioning for future schema migrations
 * - Per-puzzle-set storage (keyed by set index)
 * - Graceful error handling for corrupted data
 */

const STORAGE_KEY_PREFIX = "figure_game";
const STORAGE_VERSION = 3;

/**
 * Game state schema:
 * {
 *   version: number,
 *   puzzleSetIndex: number,
 *   currentPuzzleIndex: number,
 *   starsEarned: [number, number, number, number, number],
 *   gameCompleted: boolean,
 *   puzzleStates: [PuzzleState | null, PuzzleState | null, PuzzleState | null, PuzzleState | null, PuzzleState | null],
 *   lastUpdated: string (ISO date)
 * }
 *
 * PuzzleState: {
 *   allOperands: { [id]: { initial, current, isVoid } },
 *   operationHistory: HistoryEntry[],
 *   submittedActiveId: number | null,
 *   exactMatchPopupDismissed: boolean
 * }
 */

/**
 * Generate storage key for a specific puzzle set
 * @param {number} puzzleSetIndex - The puzzle set index
 * @returns {string} Storage key
 */
function getStorageKey(puzzleSetIndex) {
  return `${STORAGE_KEY_PREFIX}_set_${puzzleSetIndex}`;
}

/**
 * Save game state to local storage
 * @param {number} puzzleSetIndex - The puzzle set index
 * @param {Object} state - The game state to save
 * @returns {boolean} Success status
 */
export function saveGameState(puzzleSetIndex, state) {
  try {
    const storageData = {
      version: STORAGE_VERSION,
      puzzleSetIndex,
      currentPuzzleIndex: state.currentPuzzleIndex,
      starsEarned: state.starsEarned,
      gameCompleted: state.gameCompleted,
      puzzleStates: state.puzzleStates,
      lastUpdated: new Date().toISOString(),
    };

    const key = getStorageKey(puzzleSetIndex);
    localStorage.setItem(key, JSON.stringify(storageData));
    return true;
  } catch (error) {
    console.error("Failed to save game state:", error);
    return false;
  }
}

/**
 * Load game state from local storage
 * @param {number} puzzleSetIndex - The puzzle set index
 * @returns {Object|null} The saved state or null if not found/invalid
 */
export function loadGameState(puzzleSetIndex) {
  try {
    const key = getStorageKey(puzzleSetIndex);
    const data = localStorage.getItem(key);

    if (!data) {
      return null;
    }

    const parsed = JSON.parse(data);

    // Validate version - reject if missing, older, or newer than current
    if (!parsed.version || parsed.version !== STORAGE_VERSION) {
      console.warn("Storage version mismatch, ignoring saved state");
      return null;
    }

    // Version migration can be added here in the future
    // if (parsed.version === 1) { migrateV1ToV2(parsed); }

    // Validate required fields
    if (!validateGameState(parsed)) {
      console.warn("Invalid game state structure, ignoring saved state");
      return null;
    }

    return {
      currentPuzzleIndex: parsed.currentPuzzleIndex,
      starsEarned: parsed.starsEarned,
      gameCompleted: parsed.gameCompleted,
      puzzleStates: parsed.puzzleStates,
    };
  } catch (error) {
    console.error("Failed to load game state:", error);
    return null;
  }
}

/**
 * Validate game state structure
 * @param {Object} state - The state to validate
 * @returns {boolean} Whether the state is valid
 */
function validateGameState(state) {
  if (typeof state.currentPuzzleIndex !== "number") return false;
  if (!Array.isArray(state.starsEarned) || state.starsEarned.length !== 5) return false;
  if (typeof state.gameCompleted !== "boolean") return false;
  if (!Array.isArray(state.puzzleStates) || state.puzzleStates.length !== 5) return false;

  // Validate each puzzle state (can be null or valid object)
  for (const puzzleState of state.puzzleStates) {
    if (puzzleState !== null) {
      if (typeof puzzleState.allOperands !== "object") return false;
      if (!Array.isArray(puzzleState.operationHistory)) return false;
    }
  }

  return true;
}

/**
 * Clear saved game state for a specific puzzle set
 * @param {number} puzzleSetIndex - The puzzle set index
 */
export function clearGameState(puzzleSetIndex) {
  try {
    const key = getStorageKey(puzzleSetIndex);
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Failed to clear game state:", error);
  }
}

/**
 * Check if a saved game exists for a puzzle set
 * @param {number} puzzleSetIndex - The puzzle set index
 * @returns {boolean} Whether a saved game exists
 */
export function hasSavedGame(puzzleSetIndex) {
  try {
    const key = getStorageKey(puzzleSetIndex);
    return localStorage.getItem(key) !== null;
  } catch (error) {
    return false;
  }
}

/**
 * Clear all Figure game data from local storage
 */
export function clearAllGameData() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch (error) {
    console.error("Failed to clear all game data:", error);
  }
}
