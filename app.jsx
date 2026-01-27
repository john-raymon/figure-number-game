import { useSignal } from "@preact/signals";
import { useEffect } from "preact/hooks";
import { getPuzzleSet, getTodaysPuzzleSetIndex } from "./puzzles.js";
import { saveGameState, loadGameState, generatePuzzleSetHash } from "./storage.js";
import {
  trackPuzzleComplete,
  trackGameComplete,
  trackExactMatch,
  trackGameStart,
  trackBlockedOperation,
  trackUndo,
  trackPuzzleSwitch,
} from "./analytics.js";

/** TODO:
 * - inactivate an operation that's blocked once the toast message disappears, this makes for a smoother ux
 * - whenever a number is greater than 4 digits, reduce the font size to fit within the container better
 */
function performUndo({ operationHistory, allOperands, activeOperation, activeId }) {
  const lastEntry = operationHistory.value.at(-1);
  // debugger;

  const newAllOperands = { ...allOperands.value };

  // remove void from first operand group
  newAllOperands[lastEntry.firstOperandId] = { ...newAllOperands[lastEntry.firstOperandId], isVoid: false };

  const isOnlyEntry = operationHistory.value.length === 1;

  newAllOperands[lastEntry.secondOperandId] = {
    ...newAllOperands[lastEntry.secondOperandId],
    current: isOnlyEntry ? null : lastEntry.secondOperandPreviousValue,
  };

  allOperands.value = newAllOperands;

  activeId.value = null;
  activeOperation.value = null;

  operationHistory.value = operationHistory.value.slice(0, -1);
}

function performOperation(firstOperand, secondOperand, operation) {
  switch (operation) {
    case "add":
      return firstOperand + secondOperand;
    case "subtract":
      // disallow negative numbers and zero
      const subResult = firstOperand - secondOperand;
      if (subResult <= 0) {
        return null;
      }
      return subResult;

    case "multiply":
      return firstOperand * secondOperand;
    case "divide":
      // if the quotient is not an integer, or is zero, then we should not allow the operation
      if (firstOperand % secondOperand !== 0) {
        return null;
      }
      const divResult = firstOperand / secondOperand;
      if (divResult === 0) {
        return null;
      }
      return divResult;
    default:
      return null;
  }
}

function StarCountProgressBar({
  starProgressUIVersion,
  totalStarsEarned,
  starProgress,
  progressPoints,
  className = "",
}) {
  return (
    <div className={className}>
      <div className="star-progress-rank-container">
        <p className="star-progress-rank-text">{starProgressUIVersion}</p>
      </div>

      <div className="relative flex w-auto grow">
        <div data-star-count={`${totalStarsEarned}`} className={`star-count-progress-bar ${starProgress}`}>
          {progressPoints.flatMap((point, index) => [
            <div key={`endpoint-${point}`} className={`endpoint endpoint-${point}`}>
              <ProgressBarStar className="invisible" starCount={totalStarsEarned} />
            </div>,
            index < progressPoints.length - 1 ? ( // only add segment if not the last point
              <div key={`segment-${point}-${point + 1}`} className={`segment segment-${point}-${point + 1}`}>
                <ProgressBarStar className="invisible" starCount={totalStarsEarned} />
              </div>
            ) : null,
          ])}
        </div>
      </div>
    </div>
  );
}

function ProgressBarStar({ starCount = 0, className = "" }) {
  return (
    <div className={`invisible ${className}`.trim()}>
      <p data-star-count={starCount}></p>
      <YellowStarIcon />
    </div>
  );
}

export function NumberContainer({
  id,
  activeId,
  operand,
  activeOperation,
  allOperands,
  operationHistory,
  blockedMessage,
  blockedShakeId,
  blockedShakeTarget,
  blockedShakeLastTime,
  blockedShakeQueuedTarget,
  onPuzzleModified,
  currentPuzzleIndex,
}) {
  const isOpen = activeId.value === id;
  const isVoid = allOperands.value[id].isVoid;
  const isShaking = blockedShakeTarget.value === id && blockedShakeId.value > 0;

  const SHAKE_DURATION = 550;

  function scheduleClear(target) {
    setTimeout(() => {
      // scheduleClear for target
      // if a queued target exists for this same target, consume it and start another shake
      if (blockedShakeQueuedTarget.value === target) {
        // consume queued shake for target
        blockedShakeQueuedTarget.value = null;
        // clear the target to remove the `.shaking` class, then re-set to force animation restart
        blockedShakeTarget.value = null;
        setTimeout(() => {
          blockedShakeTarget.value = target;
          blockedShakeId.value++;
          blockedShakeLastTime.value = Date.now();
          // schedule again to finish that shake
          scheduleClear(target);
        }, 20);
      } else {
        blockedShakeTarget.value = null;
      }
    }, SHAKE_DURATION);
  }

  function fmtNumber(n) {
    return Number.isInteger(n) ? n : parseFloat(n.toFixed(3));
  }

  return (
    <div
      id="entire-number-container"
      className={`number-container ${isVoid ? "void" : "visible"}`}
      onClick={(e) => {
        // if this is already open, close it
        // otherwise, open it and close all others
        if (activeOperation.value === null) {
          // if we're here this means this is the first operand for the operation
          activeId.value = isOpen ? null : id;
          // be sure to reset the activeOperation
        } else {
          if (isOpen) {
            // if the activeId is the same as the id of the current element, then we should close it,
            // this happens when the user clicks on an operation then clicks on the same number again
            activeId.value = null;
            activeOperation.value = null;
            return;
          }
          const historyEntry = {
            firstOperandId: null,
            firstOperandValue: null,
            secondOperandId: null,
            secondOperandPreviousValue: null,
            secondOperandCurrentValue: null,
            operation: activeOperation.value,
          };
          // if we're here this means this is the second operand for the operation ...
          // if there's an active operation,
          // then we can assume that this next click, is the second operand for the operation,
          // and the current activeId's operand is the first operand for the operation
          // we can then perform the operation and update the answer
          // also we want to keep a log of the operands and operations performed so we can undo if necessary
          // be sure to reset the activeOperation and activeId after performing the operation
          const firstOperandGroup = allOperands.value[activeId.value];
          const firstOperand = firstOperandGroup.current ?? firstOperandGroup.initial; // use the current value if it exists, otherwise use the initial value

          historyEntry.firstOperandId = activeId.value;
          historyEntry.firstOperandValue = firstOperand;

          const secondOperandGroup = allOperands.value[id];
          const secondOperand = secondOperandGroup.current ?? secondOperandGroup.initial;

          historyEntry.secondOperandId = id;
          historyEntry.secondOperandPreviousValue = secondOperand;

          // we can now perform the operation
          const newValue = performOperation(firstOperand, secondOperand, activeOperation.value);

          // if the operation was successful, then we can update the UI
          if (newValue !== null) {
            historyEntry.secondOperandCurrentValue = newValue;

            // since we got a value, we void the first operand group, to indicate that it has been used in an operation, this will
            // trigger the UI to hide the spot where the first operand was at
            firstOperandGroup.isVoid = true;
            secondOperandGroup.current = newValue; // update the current value of the second operand group to the new value

            activeOperation.value = null;
            activeId.value = id; // TODO: or maybe should I make the second operand group the new activeID, so that it's highlighted, as the most recent new value

            operationHistory.value = [...operationHistory.value, historyEntry];

            // Reset stars when puzzle is modified
            if (onPuzzleModified) onPuzzleModified();
          } else {
            // Operation was blocked: trigger shake without interrupting an active shake.
            const target = activeId.value;
            const now = Date.now();
            const sinceLast = now - blockedShakeLastTime.value;
            // block attempt target
            if (blockedShakeTarget.value === null || sinceLast >= SHAKE_DURATION) {
              // nothing currently shaking (or last shake finished): start one
              blockedShakeTarget.value = target;
              blockedShakeId.value++; // Trigger shake animation
              blockedShakeLastTime.value = now;
              scheduleClear(target);
            } else {
              // already shaking: queue a single follow-up for this target
              blockedShakeQueuedTarget.value = target;
            }

            // Only show toast message if one isn't already visible (debounce)
            if (blockedMessage.value === null) {
              if (activeOperation.value === "divide") {
                const result = firstOperand / secondOperand;
                if (result === 0) {
                  blockedMessage.value = `Can't divide this. Zero is not allowed. (${firstOperand} ÷ ${secondOperand} = 0)`;
                  trackBlockedOperation("divide", "zero_result", currentPuzzleIndex);
                } else {
                  blockedMessage.value = `Can't divide this. No decimals are allowed. (${firstOperand} ÷ ${secondOperand} = ${fmtNumber(
                    result,
                  )})`;
                  trackBlockedOperation("divide", "decimal_result", currentPuzzleIndex);
                }
              } else if (activeOperation.value === "subtract") {
                const result = firstOperand - secondOperand;
                if (result === 0) {
                  blockedMessage.value = `Can't subtract this. Zero is not allowed. (${firstOperand} − ${secondOperand} = 0)`;
                  trackBlockedOperation("subtract", "zero_result", currentPuzzleIndex);
                } else {
                  blockedMessage.value = `Can't subtract this. Only positive results are allowed. (${firstOperand} − ${secondOperand} = ${fmtNumber(
                    result,
                  )})`;
                  trackBlockedOperation("subtract", "negative_result", currentPuzzleIndex);
                }
              }

              // Auto-dismiss after 2 seconds
              setTimeout(() => {
                blockedMessage.value = null;
              }, 2500);
            }
          }
        }
      }}
    >
      <div
        id="operations-container"
        className={`operations-popup ${isOpen ? "open" : "closed"}`}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div
          className={`operation-button ${activeOperation.value === "divide" ? "active" : ""}`}
          onClick={(e) => {
            // Clicking on the button area (not the symbol) deselects active operation
            if (activeOperation.value !== null) {
              activeOperation.value = null;
            }
          }}
        >
          <div
            className={`operation-symbol ${isShaking ? `shaking shake-${blockedShakeId.value}` : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              activeOperation.value = activeOperation.value == "divide" ? null : "divide";
            }}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="operation-icon">
              <circle cx="12" cy="4" r="2.5" fill="currentColor" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <circle cx="12" cy="20" r="2.5" fill="currentColor" />
            </svg>
          </div>
        </div>
        <div
          className={`operation-button ${activeOperation.value === "multiply" ? "active" : ""}`}
          onClick={(e) => {
            if (activeOperation.value !== null) {
              activeOperation.value = null;
            }
          }}
        >
          <div
            className={`operation-symbol ${isShaking ? `shaking shake-${blockedShakeId.value}` : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              activeOperation.value = activeOperation.value == "multiply" ? null : "multiply";
            }}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="operation-icon">
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
        <div
          className={`operation-button ${activeOperation.value === "subtract" ? "active" : ""}`}
          onClick={(e) => {
            if (activeOperation.value !== null) {
              activeOperation.value = null;
            }
          }}
        >
          <div
            className={`operation-symbol ${isShaking ? `shaking shake-${blockedShakeId.value}` : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              activeOperation.value = activeOperation.value == "subtract" ? null : "subtract";
            }}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="operation-icon">
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
        <div
          className={`operation-button ${activeOperation.value === "add" ? "active" : ""}`}
          onClick={(e) => {
            if (activeOperation.value !== null) {
              activeOperation.value = null;
            }
          }}
        >
          <div
            className={`operation-symbol ${isShaking ? `shaking shake-${blockedShakeId.value}` : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              activeOperation.value = activeOperation.value == "add" ? null : "add";
            }}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="operation-icon">
              <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      </div>
      <div className="number-display" id="number-container">
        {operand.current ?? operand.initial}
      </div>
    </div>
  );
}
// end of NumberContainer

// --- Helper Functions for Puzzle Logic ---

/**
 * Calculate star rating based on distance from target
 * @param {number} value - The value to compare
 * @param {number} target - The target number
 * @returns {number} Stars earned (0-3)
 */
function calculateStars(value, target) {
  const distance = Math.abs(value - target);
  if (distance === 0) return 3;
  if (distance <= 10) return 2;
  if (distance <= 25) return 1;
  return 0;
}

/**
 * Get the current value of an operand (current or initial)
 * @param {Object} operand - The operand object
 * @returns {number} The current value
 */
function getOperandValue(operand) {
  return operand.current ?? operand.initial;
}

/**
 * Check if an operand has been derived from at least one calculation
 * @param {Object} operand - The operand object
 * @returns {boolean} True if the operand has a calculated value
 */
function isCalculatedOperand(operand) {
  return operand.current !== null;
}

/**
 * Check if all numbers have been used (only one non-void operand remains)
 * @param {Object} allOperands - All operands object
 * @returns {boolean} True if only one operand remains
 */
function isAllNumbersUsed(allOperands) {
  const nonVoidCount = Object.values(allOperands).filter((op) => !op.isVoid).length;
  return nonVoidCount === 1;
}

/**
 * Get the last remaining (non-void) operand
 * @param {Object} allOperands - All operands object
 * @returns {Object|null} The last remaining operand or null
 */
function getLastRemainingOperand(allOperands) {
  const entries = Object.entries(allOperands);
  for (const [id, operand] of entries) {
    if (!operand.isVoid) {
      return { id, operand };
    }
  }
  return null;
}

/**
 * Create initial operands from puzzle numbers
 * @param {number[]} numbers - Array of 6 numbers
 * @returns {Object} Operands object keyed by index
 */
function createOperandsFromNumbers(numbers) {
  const operands = {};
  numbers.forEach((num, index) => {
    operands[index] = { initial: num, current: null, isVoid: false };
  });
  return operands;
}

/**
 * Get the puzzle key by index
 * @param {number} index - Puzzle index (0, 1, 2, 3, 4)
 * @returns {string} Puzzle key
 */
function getPuzzleKey(index) {
  const keys = ["puzzle1", "puzzle2", "puzzle3", "puzzle4", "puzzle5"];
  return keys[index];
}

function getOperationSymbol(operation) {
  switch (operation) {
    case "add":
      return "+";
    case "subtract":
      return "−";
    case "multiply":
      return "×";
    case "divide":
      return "÷";
    default:
      return "";
  }
}

// function to house star svg
function StarIcon() {
  return (
    <div className="star-icon-svg">
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 -0.5 25 25" fill="none">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M14.349 8.515L12.5 5L10.651 8.515C10.5204 8.77186 10.3313 8.99449 10.099 9.165C9.86556 9.33638 9.59543 9.45107 9.31 9.5L5.5 10.247L8.16 13.428C8.52377 13.8267 8.69542 14.3643 8.63 14.9L8.124 19L11.632 17.3C11.9026 17.1689 12.1993 17.1006 12.5 17.1C12.7821 17.1009 13.0599 17.1694 13.31 17.3L16.9 18.895L16.394 14.844C16.33 14.3095 16.502 13.7736 16.865 13.376L19.5 10.247L15.69 9.5C15.4042 9.45122 15.1337 9.33652 14.9 9.165C14.6681 8.99438 14.4793 8.77175 14.349 8.515Z"
          stroke="#000000"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
}

function YellowStarIcon({ containerClasses, starFillColor = "#ffcb45", strokeColor = "#ffcb45", strokeWidth = "1.5" }) {
  return (
    <div className={`yellow-star-icon-container ${containerClasses}`}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="4.5 4 16 16" fill={starFillColor}>
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M14.349 8.515L12.5 5L10.651 8.515C10.5204 8.77186 10.3313 8.99449 10.099 9.165C9.86556 9.33638 9.59543 9.45107 9.31 9.5L5.5 10.247L8.16 13.428C8.52377 13.8267 8.69542 14.3643 8.63 14.9L8.124 19L11.632 17.3C11.9026 17.1689 12.1993 17.1006 12.5 17.1C12.7821 17.1009 13.0599 17.1694 13.31 17.3L16.9 18.895L16.394 14.844C16.33 14.3095 16.502 13.7736 16.865 13.376L19.5 10.247L15.69 9.5C15.4042 9.45122 15.1337 9.33652 14.9 9.165C14.6681 8.99438 14.4793 8.77175 14.349 8.515Z"
          stroke={strokeColor}
          stroke-width={strokeWidth}
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
}

function RepeatedStars({ hasExactMatch, finalStars, selectedOperandStars }) {
  const starCount = hasExactMatch ? 3 : finalStars > 0 ? finalStars : selectedOperandStars;
  return (
    <div className="repeated-stars-container">
      {Array.from({ length: starCount }, (_, i) => (
        <StarIcon key={i} />
      ))}
    </div>
  );
}

export function App() {
  // Puzzle set index based on current date (Eastern Time)
  const puzzleSetIndex = getTodaysPuzzleSetIndex();
  const puzzleSet = getPuzzleSet(puzzleSetIndex);

  // Generate hash of puzzle content for cache invalidation
  const puzzleSetHash = generatePuzzleSetHash(puzzleSet);

  // Load saved state from local storage (or null if none exists or content changed)
  const savedState = loadGameState(puzzleSetIndex, puzzleSetHash);

  // Puzzle progression state (initialize from saved state if available)
  const currentPuzzleIndex = useSignal(savedState?.currentPuzzleIndex ?? 0);
  const starsEarned = useSignal(savedState?.starsEarned ?? [0, 0, 0, 0, 0]);
  const gameCompleted = useSignal(savedState?.gameCompleted ?? false);
  const showCompletedPopup = useSignal(false); // Controls visibility of game completed popup
  const showExactMatchPopup = useSignal(false); // Controls visibility of exact match popup

  // Per-puzzle state storage (initialize from saved state if available)
  const puzzleStates = useSignal(savedState?.puzzleStates ?? [null, null, null, null, null]);

  // Get initial exactMatchPopupDismissed from saved puzzle state
  const getInitialPopupDismissed = () => {
    const savedPuzzleState = savedState?.puzzleStates?.[savedState?.currentPuzzleIndex ?? 0];
    return savedPuzzleState?.exactMatchPopupDismissed ?? false;
  };
  const exactMatchPopupDismissed = useSignal(getInitialPopupDismissed());

  // Get current puzzle data
  const getCurrentPuzzle = () => {
    const puzzleKey = getPuzzleKey(currentPuzzleIndex.value);
    return puzzleSet[puzzleKey];
  };

  // Helper to get puzzle by index
  const getPuzzleByIndex = (index) => {
    const puzzleKey = getPuzzleKey(index);
    return puzzleSet[puzzleKey];
  };

  // Initialize current puzzle state
  const getInitialPuzzleState = () => {
    const savedPuzzleState = savedState?.puzzleStates?.[currentPuzzleIndex.value];
    const puzzle = getCurrentPuzzle();

    if (savedPuzzleState) {
      return {
        target: puzzle.target,
        allOperands: savedPuzzleState.allOperands,
        operationHistory: savedPuzzleState.operationHistory,
        activeId: savedPuzzleState.submittedActiveId ?? null,
        exactMatchPopupDismissed: savedPuzzleState.exactMatchPopupDismissed ?? false,
      };
    }

    return {
      target: puzzle.target,
      allOperands: createOperandsFromNumbers(puzzle.numbers),
      operationHistory: [],
      activeId: null,
      exactMatchPopupDismissed: false,
    };
  };

  const initialState = getInitialPuzzleState();
  const target = useSignal(initialState.target);
  const allOperands = useSignal(initialState.allOperands);
  const operationHistory = useSignal(initialState.operationHistory);

  const currentTotal = useSignal(0);
  const activeId = useSignal(initialState.activeId);
  const activeOperation = useSignal(null);
  const blockedMessage = useSignal(null);
  const blockedShakeId = useSignal(0);
  const blockedShakeTarget = useSignal(null);
  // timestamp of the last shake start; used to debounce/requeue rapid clicks
  const blockedShakeLastTime = useSignal(0);
  // single queued target id to rerun a shake once the current finishes
  const blockedShakeQueuedTarget = useSignal(null);

  // Track if game_start event has been fired this session
  const hasTrackedGameStart = useSignal(false);

  // Track first engagement (when user performs first operation)
  useEffect(() => {
    if (operationHistory.value.length > 0 && !hasTrackedGameStart.value) {
      trackGameStart(puzzleSetIndex);
      hasTrackedGameStart.value = true;
    }
  }, [operationHistory.value.length]);

  // Note: exactMatchPopupDismissed is initialized from initialState in the useSignal declaration above

  // Save current puzzle state to puzzleStates
  const saveCurrentPuzzleState = () => {
    const newPuzzleStates = [...puzzleStates.value];
    newPuzzleStates[currentPuzzleIndex.value] = {
      allOperands: JSON.parse(JSON.stringify(allOperands.value)), // Deep clone
      operationHistory: JSON.parse(JSON.stringify(operationHistory.value)), // Deep clone
      submittedActiveId: activeId.value, // Track which number was selected when submitted
      exactMatchPopupDismissed: exactMatchPopupDismissed.value, // Track if popup was dismissed
    };
    puzzleStates.value = newPuzzleStates;
  };

  // Persist game state to local storage
  const persistToStorage = () => {
    // First save current puzzle state to puzzleStates
    saveCurrentPuzzleState();

    // Then persist to local storage with puzzle content hash
    saveGameState(
      puzzleSetIndex,
      {
        currentPuzzleIndex: currentPuzzleIndex.value,
        starsEarned: starsEarned.value,
        gameCompleted: gameCompleted.value,
        puzzleStates: puzzleStates.value,
      },
      puzzleSetHash,
    );
  };

  // Auto-save when key state changes
  useEffect(() => {
    persistToStorage();
  }, [starsEarned.value, gameCompleted.value, currentPuzzleIndex.value]);

  // Save on page unload (handles refresh and close)
  useEffect(() => {
    const handleBeforeUnload = () => {
      persistToStorage();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  // Load puzzle state from puzzleStates (or initialize fresh if none exists)
  const loadPuzzleState = (index) => {
    const savedPuzzleState = puzzleStates.value[index];
    const puzzle = getPuzzleByIndex(index);
    target.value = puzzle.target;

    if (savedPuzzleState) {
      // Restore saved state
      allOperands.value = savedPuzzleState.allOperands;
      operationHistory.value = savedPuzzleState.operationHistory;
      // If puzzle has stars earned, restore the submitted number as selected
      if (starsEarned.value[index] > 0 && savedPuzzleState.submittedActiveId !== undefined) {
        activeId.value = savedPuzzleState.submittedActiveId;
      } else {
        activeId.value = null;
      }
      activeOperation.value = null;
      // Restore popup dismissed state
      exactMatchPopupDismissed.value = savedPuzzleState.exactMatchPopupDismissed || false;
    } else {
      // Initialize fresh state for this puzzle
      allOperands.value = createOperandsFromNumbers(puzzle.numbers);
      operationHistory.value = [];
      activeId.value = null;
      activeOperation.value = null;
      exactMatchPopupDismissed.value = false;
    }

    // Always hide popup when switching puzzles (will auto-show if needed based on dismissed state)
    showExactMatchPopup.value = false;
  };

  // Switch to a specific puzzle by index
  const switchToPuzzle = (index) => {
    if (index === currentPuzzleIndex.value) return; // Already on this puzzle

    // Track puzzle switch
    trackPuzzleSwitch(currentPuzzleIndex.value, index);

    // Save current puzzle state before switching
    saveCurrentPuzzleState();

    // Switch to new puzzle
    currentPuzzleIndex.value = index;
    loadPuzzleState(index);
  };

  // Reset current puzzle (undo all moves)
  const resetCurrentPuzzle = () => {
    const puzzle = getCurrentPuzzle();
    allOperands.value = createOperandsFromNumbers(puzzle.numbers);
    operationHistory.value = [];
    activeId.value = null;
    activeOperation.value = null;
  };

  // Reset stars for current puzzle (called when puzzle state is modified)
  const resetCurrentPuzzleStars = () => {
    const newStarsEarned = [...starsEarned.value];
    newStarsEarned[currentPuzzleIndex.value] = 0;
    starsEarned.value = newStarsEarned;
    // Reset popup dismissed state so popup can show again when 3 stars is re-achieved
    exactMatchPopupDismissed.value = false;
  };

  // Load next puzzle
  const loadNextPuzzle = () => {
    if (currentPuzzleIndex.value < 4) {
      // Save current puzzle state before moving to next
      saveCurrentPuzzleState();

      currentPuzzleIndex.value += 1;
      loadPuzzleState(currentPuzzleIndex.value);
    } else {
      gameCompleted.value = true;
      showCompletedPopup.value = true;
      // Track game completion
      trackGameComplete(starsEarned.value, puzzleSetIndex);
    }
  };

  // Submit current result (overwrites previous score for this puzzle)
  const submitResult = (stars) => {
    const puzzle = getCurrentPuzzle();
    // Track puzzle completion
    trackPuzzleComplete(currentPuzzleIndex.value, stars, puzzleSetIndex, puzzle.target);

    const newStarsEarned = [...starsEarned.value];
    newStarsEarned[currentPuzzleIndex.value] = stars;
    starsEarned.value = newStarsEarned;
    loadNextPuzzle();
  };

  // state to track total stars earned across all puzzles
  const totalStarsEarned = `${starsEarned.value.reduce((acc, val) => acc + val, 0)}`;

  let starProgress = "beginner"; // default value
  let starProgressUIVersion = starProgress;
  const progressPoints = [1, 2, 3, 4, 5, 6, 7];

  /**
   * beginner 0 - 2 stars
   * moving up - 3-5 stars
   * solid - 6 - 8 stars
   * nice 9 - 11 stars
   * great 12
   * amazing 13-14 stars
   * genius 15 stars
   */

  switch (totalStarsEarned) {
    case "0":
    case "1":
    case "2":
      starProgress = "beginner";
      starProgressUIVersion = starProgress;
      break;
    case "3":
    case "4":
    case "5":
      starProgress = "moving-up";
      starProgressUIVersion = "moving up";
      break;
    case "6":
    case "7":
    case "8":
      starProgress = "solid";
      starProgressUIVersion = starProgress;
      break;
    case "9":
    case "10":
    case "11":
      starProgress = "nice";
      starProgressUIVersion = starProgress;
      break;
    case "12":
      starProgress = "great";
      starProgressUIVersion = starProgress;
      break;
    case "13":
    case "14":
      starProgress = "amazing";
      starProgressUIVersion = starProgress;
      break;
    case "15":
      starProgress = "genius";
      starProgressUIVersion = starProgress;
      break;
    default:
      starProgress = "beginner";
      starProgressUIVersion = starProgress;
  }

  // Compute scoring state
  const allNumbersUsed = isAllNumbersUsed(allOperands.value);
  const hasOperations = operationHistory.value.length > 0;
  const latestOperationEntry = operationHistory.value.at(-1) ?? null;
  const latestOperationText = latestOperationEntry
    ? `${latestOperationEntry.firstOperandValue} ${getOperationSymbol(latestOperationEntry.operation)} ${
        latestOperationEntry.secondOperandPreviousValue
      } = ${latestOperationEntry.secondOperandCurrentValue}`
    : "Your progress ...";
  const isMobileOperationsOpen = useSignal(false);

  // Get selected operand info (if any is selected and has been calculated)
  let selectedOperandStars = 0;
  let selectedOperandValue = null;
  let canSubmitSelected = false;

  if (activeId.value !== null && hasOperations) {
    const selectedOperand = allOperands.value[activeId.value];
    if (selectedOperand && !selectedOperand.isVoid && isCalculatedOperand(selectedOperand)) {
      selectedOperandValue = getOperandValue(selectedOperand);
      selectedOperandStars = calculateStars(selectedOperandValue, target.value);
      canSubmitSelected = selectedOperandStars > 0;
    }
  }

  // Check final result when all numbers used
  let finalStars = 0;
  let finalValue = null;
  if (allNumbersUsed) {
    const lastOperand = getLastRemainingOperand(allOperands.value);
    if (lastOperand) {
      finalValue = getOperandValue(lastOperand.operand);
      finalStars = calculateStars(finalValue, target.value);
    }
  }

  // Check for exact match (3 stars) on any calculated number
  let exactMatchValue = null;
  let hasExactMatch = false;
  if (hasOperations) {
    for (const [id, operand] of Object.entries(allOperands.value)) {
      if (!operand.isVoid && isCalculatedOperand(operand)) {
        const value = getOperandValue(operand);
        if (calculateStars(value, target.value) === 3) {
          hasExactMatch = true;
          exactMatchValue = value;
          // Auto-award 3 stars when exact match is first achieved
          if (starsEarned.value[currentPuzzleIndex.value] < 3) {
            const newStarsEarned = [...starsEarned.value];
            newStarsEarned[currentPuzzleIndex.value] = 3;
            starsEarned.value = newStarsEarned;
            // Track exact match achievement
            trackExactMatch(currentPuzzleIndex.value, puzzleSetIndex, operationHistory.value.length);
          }
          // Auto-show popup when exact match is first achieved (only if not already dismissed)
          if (!showExactMatchPopup.value && !exactMatchPopupDismissed.value) {
            showExactMatchPopup.value = true;
          }
          break;
        }
      }
    }
  }

  const isLastPuzzle = currentPuzzleIndex.value === 4;
  // TODO: add solutions to popup model when exact match
  // TODO: add popup modal for submitted results that are not exact matches

  // Deselect active operation when clicking on background/empty space
  const handleBackgroundClick = (e) => {
    // Only deselect operation button if one is active; do nothing if no operation is selected
    if (activeOperation.value === null) return;

    // Check if click target is an interactive element (number container, operation button, etc.)
    const clickedElement = e.target;
    const isInteractive =
      clickedElement.closest("[data-interactive]") ||
      clickedElement.closest(".number-container") ||
      clickedElement.closest(".operation-grid") ||
      clickedElement.closest(".submit-button") ||
      clickedElement.closest(".puzzle-tab-container") ||
      clickedElement.closest(".popup-overlay") ||
      clickedElement.closest(".undo-button");

    if (!isInteractive) {
      // Only deselect the operation button, keep the number container open
      activeOperation.value = null;
    }
  };

  return (
    <div className="mx-auto w-full flex flex-col justify-center h-screen" onClick={handleBackgroundClick}>
      {/* <div className="custom_toast">Can't subtract this. Only positive results are allowed. 6-24=-18)</div> */}
      {blockedMessage.value ? <div className="custom_toast">{blockedMessage.value}</div> : null}

      <div className="flex flex-col justify-center items-center">
        <div className="upper-section-container space-y-4 md:w-full px-4">
          <div className="md:hidden flex flex-row items-center justify-center w-full">
            <StarCountProgressBar
              className="md:hidden relative flex flex-row w-full items-center justify-center w-full"
              starProgressUIVersion={starProgressUIVersion}
              totalStarsEarned={totalStarsEarned}
              starProgress={starProgress}
              progressPoints={progressPoints}
            />
          </div>
          <div className="puzzle-tabs-container">
            <div className="puzzle-tab-container-filler"></div>
            <div className="puzzle-tabs-inner-wrapper">
              {[0, 1, 2, 3, 4].map((puzzleIdx) => (
                <div
                  key={puzzleIdx}
                  className={`puzzle-tab-container ${currentPuzzleIndex.value === puzzleIdx ? "active" : ""}`}
                  onClick={() => switchToPuzzle(puzzleIdx)}
                >
                  <p className="puzzle-tab-target-number">{getPuzzleByIndex(puzzleIdx).target}</p>
                  <div className="puzzle-tab-earned-stars">
                    <div className="flex flex-row">
                      {[0, 1, 2].map((starIdx) => (
                        <YellowStarIcon
                          key={starIdx}
                          containerClasses="puzzle-tab-yellow-star-icon-container"
                          starFillColor={starsEarned.value[puzzleIdx] > starIdx ? undefined : "#ffffff5c"}
                          strokeWidth="0.75"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="puzzle-tab-container-filler"></div>
          </div>
          <div className="relative w-full">
            <div
              className={`visible md:hidden w-full dropdown dropdown-center font-light ${
                isMobileOperationsOpen.value ? "dropdown-open" : ""
              }`}
              onFocusCapture={() => (isMobileOperationsOpen.value = true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  isMobileOperationsOpen.value = false;
                }
              }}
            >
              <div
                tabIndex={0}
                role="button"
                className="text-center w-full border-[0.075rem] border-gray-300/60 rounded-md py-2 pr-4 pl-6"
              >
                <div className="flex flex-row items-center justify-between w-full">
                  <p className={`mobile-operations-initial-text ${hasOperations ? "" : "idle"}`}>
                    {hasOperations && isMobileOperationsOpen.value ? "Your operations: " : latestOperationText}
                  </p>
                  <div className="dropdown-arrow-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                      <path d="M7 10L12 15L17 10" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              <div tabIndex="-1" className=" dropdown-content rounded-box z-99 w-full shadow-lg font-light">
                <div className="mobile-operations-sequence-container">
                  {operationHistory.value.length === 0 && (
                    <p className="empty-operations-text">Completed operations will appear here.</p>
                  )}
                  <div className="mobile-operations-sequence">
                    {operationHistory.value.map((entry, index) => (
                      <p key={`${entry.firstOperandId}-${entry.secondOperandId}-${index}`}>
                        {entry.firstOperandValue} {getOperationSymbol(entry.operation)}{" "}
                        {entry.secondOperandPreviousValue} = {entry.secondOperandCurrentValue}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="split-view-container">
          <div className="split-view-left-container">
            <div className="answer-display">
              <p className="target-answer">{target.value}</p>
            </div>

            <div className="numbers-grid">
              <div className="grid-item">
                <NumberContainer
                  id={0}
                  activeId={activeId}
                  operand={allOperands.value[0]}
                  activeOperation={activeOperation}
                  allOperands={allOperands}
                  currentTotal={currentTotal}
                  operationHistory={operationHistory}
                  blockedMessage={blockedMessage}
                  blockedShakeId={blockedShakeId}
                  blockedShakeTarget={blockedShakeTarget}
                  blockedShakeLastTime={blockedShakeLastTime}
                  blockedShakeQueuedTarget={blockedShakeQueuedTarget}
                  onPuzzleModified={resetCurrentPuzzleStars}
                  currentPuzzleIndex={currentPuzzleIndex.value}
                />
              </div>
              <div className="grid-item">
                <NumberContainer
                  id={1}
                  activeId={activeId}
                  operand={allOperands.value[1]}
                  activeOperation={activeOperation}
                  allOperands={allOperands}
                  currentTotal={currentTotal}
                  operationHistory={operationHistory}
                  blockedMessage={blockedMessage}
                  blockedShakeId={blockedShakeId}
                  blockedShakeTarget={blockedShakeTarget}
                  blockedShakeLastTime={blockedShakeLastTime}
                  blockedShakeQueuedTarget={blockedShakeQueuedTarget}
                  onPuzzleModified={resetCurrentPuzzleStars}
                  currentPuzzleIndex={currentPuzzleIndex.value}
                />
              </div>
              <div className="grid-item">
                <NumberContainer
                  id={2}
                  activeId={activeId}
                  operand={allOperands.value[2]}
                  activeOperation={activeOperation}
                  allOperands={allOperands}
                  currentTotal={currentTotal}
                  operationHistory={operationHistory}
                  blockedMessage={blockedMessage}
                  blockedShakeId={blockedShakeId}
                  blockedShakeTarget={blockedShakeTarget}
                  blockedShakeLastTime={blockedShakeLastTime}
                  blockedShakeQueuedTarget={blockedShakeQueuedTarget}
                  onPuzzleModified={resetCurrentPuzzleStars}
                  currentPuzzleIndex={currentPuzzleIndex.value}
                />
              </div>
              <div className="grid-item">
                <NumberContainer
                  id={3}
                  activeId={activeId}
                  operand={allOperands.value[3]}
                  activeOperation={activeOperation}
                  allOperands={allOperands}
                  currentTotal={currentTotal}
                  operationHistory={operationHistory}
                  blockedMessage={blockedMessage}
                  blockedShakeId={blockedShakeId}
                  blockedShakeTarget={blockedShakeTarget}
                  blockedShakeLastTime={blockedShakeLastTime}
                  blockedShakeQueuedTarget={blockedShakeQueuedTarget}
                  onPuzzleModified={resetCurrentPuzzleStars}
                  currentPuzzleIndex={currentPuzzleIndex.value}
                />
              </div>
              <div className="grid-item">
                <NumberContainer
                  id={4}
                  activeId={activeId}
                  operand={allOperands.value[4]}
                  activeOperation={activeOperation}
                  allOperands={allOperands}
                  currentTotal={currentTotal}
                  operationHistory={operationHistory}
                  blockedMessage={blockedMessage}
                  blockedShakeId={blockedShakeId}
                  blockedShakeTarget={blockedShakeTarget}
                  blockedShakeLastTime={blockedShakeLastTime}
                  blockedShakeQueuedTarget={blockedShakeQueuedTarget}
                  onPuzzleModified={resetCurrentPuzzleStars}
                  currentPuzzleIndex={currentPuzzleIndex.value}
                />
              </div>
              <div className="grid-item">
                <NumberContainer
                  id={5}
                  activeId={activeId}
                  operand={allOperands.value[5]}
                  activeOperation={activeOperation}
                  allOperands={allOperands}
                  currentTotal={currentTotal}
                  operationHistory={operationHistory}
                  blockedMessage={blockedMessage}
                  blockedShakeId={blockedShakeId}
                  blockedShakeTarget={blockedShakeTarget}
                  blockedShakeLastTime={blockedShakeLastTime}
                  blockedShakeQueuedTarget={blockedShakeQueuedTarget}
                  onPuzzleModified={resetCurrentPuzzleStars}
                  currentPuzzleIndex={currentPuzzleIndex.value}
                />
              </div>
            </div>

            <div className={`undo-button ${operationHistory.value.length ? "enabled" : "disabled"}`}>
              <div
                onClick={(e) => {
                  if (operationHistory.value.length) {
                    // Track undo action
                    trackUndo(currentPuzzleIndex.value, operationHistory.value.length);
                    performUndo({ operationHistory, allOperands, activeOperation, activeId });
                    resetCurrentPuzzleStars();
                  }
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="undo-icon" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M212.333 224.333H12c-6.627 0-12-5.373-12-12V12C0 5.373 5.373 0 12 0h48c6.627 0 12 5.373 12 12v78.112C117.773 39.279 184.26 7.47 258.175 8.007c136.906.994 246.448 111.623 246.157 248.532C504.041 393.258 393.12 504 256.333 504c-64.089 0-122.496-24.313-166.51-64.215-5.099-4.622-5.334-12.554-.467-17.42l33.967-33.967c4.474-4.474 11.662-4.717 16.401-.525C170.76 415.336 211.58 432 256.333 432c97.268 0 176-78.716 176-176 0-97.267-78.716-176-176-176-58.496 0-110.28 28.476-142.274 72.333h98.274c6.627 0 12 5.373 12 12v48c0 6.627-5.373 12-12 12z"></path>
                </svg>
              </div>
            </div>

            <div className="puzzle-status-container">
              <div className="puzzle-status">
                <button
                  onClick={(e) =>
                    hasExactMatch || (allNumbersUsed && finalStars > 0) || (!allNumbersUsed && canSubmitSelected)
                      ? submitResult(hasExactMatch ? 3 : finalStars > 0 ? finalStars : selectedOperandStars)
                      : null
                  }
                  className={`submit-button ${
                    hasExactMatch || (allNumbersUsed && finalStars > 0) || (!allNumbersUsed && canSubmitSelected)
                      ? "active"
                      : "disabled"
                  }`}
                >
                  Submit{" "}
                  {hasExactMatch || (allNumbersUsed && finalStars > 0) || (!allNumbersUsed && canSubmitSelected) ? (
                    <RepeatedStars
                      hasExactMatch={hasExactMatch}
                      finalStars={finalStars}
                      selectedOperandStars={selectedOperandStars}
                    />
                  ) : null}
                </button>
              </div>
            </div>
          </div>
          <div className="split-view-right-container">
            {/* star count progress bar */}
            <StarCountProgressBar
              className="relative flex flex-row w-full items-center justify-center sm:w-[90%] lg:w-[80%] py-6"
              starProgressUIVersion={starProgressUIVersion}
              totalStarsEarned={totalStarsEarned}
              starProgress={starProgress}
              progressPoints={progressPoints}
            />
            {/* <div className="relative flex flex-row w-full items-center justify-center sm:w-[90%] lg:w-[80%] py-4">
              <div className="star-progress-rank-container">
                <p className="star-progress-rank-text">{starProgressUIVersion}</p>
              </div>

              <div className="relative flex w-auto grow">
                <div data-star-count={`${totalStarsEarned}`} className={`star-count-progress-bar ${starProgress}`}>
                  {progressPoints.flatMap((point, index) => [
                    <div key={`endpoint-${point}`} className={`endpoint endpoint-${point}`}>
                      <ProgressBarStar className="invisible" starCount={totalStarsEarned} />
                    </div>,
                    index < progressPoints.length - 1 ? ( // only add segment if not the last point
                      <div key={`segment-${point}-${point + 1}`} className={`segment segment-${point}-${point + 1}`}>
                        <ProgressBarStar className="invisible" starCount={totalStarsEarned} />
                      </div>
                    ) : null,
                  ])}
                </div>
              </div>
            </div> */}

            <div className="your-operations-container">
              <p>{hasOperations ? "Your operations:" : "Completed operations will appear here."}</p>

              <div className="operations-sequence">
                {operationHistory.value.map((entry, index) => (
                  <p key={`${entry.firstOperandId}-${entry.secondOperandId}-${index}`}>
                    {entry.firstOperandValue} {getOperationSymbol(entry.operation)} {entry.secondOperandPreviousValue} ={" "}
                    {entry.secondOperandCurrentValue}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showExactMatchPopup.value && hasExactMatch ? (
        <div class="popup-overlay">
          <div className="popup-inner-container">
            <p>🎯 Great job! You reached an exact match!</p>
            <div class="flex flex-row justify-center items-center space-x-4">
              <YellowStarIcon />
              <YellowStarIcon />
              <YellowStarIcon />
            </div>
            <div className="operations-sequence">
              <p className="font-bold mb-1">Your solution:</p>
              {operationHistory.value.map((entry, index) => (
                <p key={`popup-${entry.firstOperandId}-${entry.secondOperandId}-${index}`}>
                  {entry.firstOperandValue} {getOperationSymbol(entry.operation)} {entry.secondOperandPreviousValue} ={" "}
                  {entry.secondOperandCurrentValue}
                </p>
              ))}
            </div>
            <div>
              <p>Target: {target.value}</p>
              <p>You got: {exactMatchValue}</p>
              <p>Difference: {Math.abs(target.value - exactMatchValue)}</p>
            </div>

            <div className="flex flex-col space-y-4">
              <button
                class="submit-button next-puzzle"
                onClick={() => {
                  showExactMatchPopup.value = false;
                  exactMatchPopupDismissed.value = true;
                  submitResult(3);
                }}
              >
                {!isLastPuzzle ? "Next Puzzle" : "Continue to Summary"}
              </button>

              <button
                class="submit-button back-to-puzzles"
                onClick={() => {
                  showExactMatchPopup.value = false;
                  exactMatchPopupDismissed.value = true;
                }}
              >
                Back to Puzzles
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Game completed - show final summary */}
      {showCompletedPopup.value ? (
        <div class="popup-overlay">
          <div className="popup-inner-container">
            <p>
              You completed today's puzzles and earned {starsEarned.value.reduce((a, b) => a + b, 0)} stars out of 15!
            </p>
            <p>Come back tomorrow for the next set of puzzles!</p>
            <button class="submit-button next-puzzle" onClick={() => (showCompletedPopup.value = false)}>
              Back to Puzzles
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
