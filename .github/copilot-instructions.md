# Figure - AI Coding Guidelines

## Project Overview

Figures is a free daily number puzzle game inspired by:

- **NYTimes Digits** - The cancelled New York Times math puzzle game (2023)
- **Countdown** - The British TV game show's "numbers round" segment

Players combine 6 numbers using basic arithmetic operations (addition, subtraction, multiplication, division) to reach a target number. The UI allows users to select numbers and operations interactively, with visual feedback and an operation history.

## Architecture

- **Frontend**: Preact with HTM templating and @preact/signals for reactive state management
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite` plugin
- **Build Tool**: Vite with `@preact/preset-vite` for fast dev server and optimized production builds
- **Dependencies**: Installed via npm (preact, htm, @preact/signals, tailwindcss)

## Key Components

- `NumberContainer`: Individual number circles with operation selection UI
- `App`: Main component managing global state (operands, operations, history)
- State signals: `allOperands`, `activeId`, `activeOperation`, `operationHistory`
- Blocked operation signals: `blockedMessage`, `blockedShakeId`, `blockedShakeTarget`, `blockedShakeLastTime`, `blockedShakeQueuedTarget`

## Operation Rules

- **Addition/Multiplication**: Standard operations
- **Subtraction**: Disallows negative results (returns null)
- **Division**: Only allows integer quotients (no floats, returns null if remainder exists)
- Operations consume the first operand (marks as `isVoid: true`) and update the second operand

## Interaction Flow

1. Click number → opens operation grid (÷ × − +)
2. Select operation → highlights in green
3. Click second number → performs operation, updates UI, logs to history
4. Undo button (⟲) reverses last operation

## Blocked Operation UX

When an operation is invalid (division results in decimal, subtraction results in negative):

- **Toast message**: Detailed message shown at top (e.g., "can't divide 9 by 10, only whole number answers are allowed (9 ÷ 10 = 0.9)"). Auto-dismisses after 2 seconds. Debounced — won't show again while visible.
- **Shake animation**: The selected operation symbol shakes. Repeated blocked attempts queue a single follow-up shake without interrupting the current animation.

## Development Workflow

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # Production build to dist/
npm run preview  # Preview production build locally
```

## Deployment

- **Platform**: Fly.io with Docker-based builds
- **Static Server**: `serve` (not `http-server`) for proper cache header support
- **Cache Strategy**:
  - `index.html`: `no-cache, no-store, must-revalidate` (always fetch fresh)
  - `assets/*`: `max-age=31536000, immutable` (cached forever, content-hashed filenames)
- **Config**: `serve.json` defines cache headers, copied into Docker image

### Domain Redirect (www → non-www)

`www.figuresgame.com` and `figuresgame.com` are **different browser origins** with separate localStorage. To ensure all users share the same game state, we redirect www to non-www in `main.jsx`:

```javascript
if (window.location.hostname === "www.figuresgame.com") {
  window.location.replace(window.location.href.replace("www.figuresgame.com", "figuresgame.com"));
}
```

**Caveat**: This is a client-side redirect, so there's a tiny visual flash before redirect. A server-side redirect (faster, better for SEO) would require switching from `serve` to a Node.js server or configuring at DNS/CDN level. For a game, the JS redirect is acceptable.

## Code Patterns

- Use HTM template literals: `` html`<div>${value}</div>` ``
- Signals for state: `const signal = useSignal(initialValue)`
- Event handlers: `onClick=${(e) => { ... }}`
- Conditional classes: `class="${condition ? 'class1' : 'class2'}"`
- Grid layout: `grid grid-cols-3 gap-x-4 gap-y-10`

## File Structure

- `app.jsx`: Main application logic and components
- `puzzles.js`: 92 puzzle sets with 5 puzzles each, helper functions (`getPuzzleSet`, `getTodaysPuzzleSetIndex`, `getTotalSets`), one set per day (Eastern Time),
  so we have 92 days worth of puzzles. Will loop back to start after that.
- `storage.js`: Local storage persistence with versioning and puzzle content hashing
- `index.html`: Entry point (Vite handles module loading)
- `input.css`: Tailwind CSS entry file (imported directly in JS)
- `vite.config.js`: Vite configuration (if present)
- `serve.json`: Cache header configuration for production static file serving
- `Dockerfile`: Production Docker build using `serve` for static hosting

## Critical Constants

### BASE_DATE (puzzles.js)

```javascript
const BASE_DATE = new Date("2026-01-20T00:00:00-05:00"); // Eastern Time
```

**DO NOT CHANGE THIS DATE.** This is the launch date used to calculate which puzzle set to show each day. Changing it will:

- Break users' saved progress (localStorage keys include set index)
- Show the wrong puzzle for the day
- Confuse returning players

When running scripts that regenerate `puzzles.js` (like `fix-puzzles.mjs`), ensure the output preserves this exact `BASE_DATE` constant and the `getTodaysPuzzleSetIndex()` function that uses it.

## State Management

Each operand has: `{ initial: number, current: number|null, isVoid: boolean }`

- `initial`: Starting value
- `current`: Result of operations (null means use initial)
- `isVoid`: Hide container after being consumed in operation

## Local Storage Persistence

Game state is persisted to localStorage per puzzle set with automatic invalidation.

### Storage Schema

```javascript
{
  version: 3,                    // Schema version (bump for breaking changes)
  puzzleSetIndex: number,        // Which daily puzzle set
  puzzleSetHash: string,         // Hash of puzzle content (auto-invalidates on content change)
  currentPuzzleIndex: number,
  starsEarned: [0, 0, 0, 0, 0],
  gameCompleted: boolean,
  puzzleStates: [...],           // Per-puzzle state (operands, history, etc.)
  lastUpdated: string            // ISO date
}
```

### Cache Invalidation

- **Version mismatch**: If `STORAGE_VERSION` in code differs from saved state, state is rejected
- **Puzzle content change**: A hash of the **current day's puzzle set** is stored; if that specific set's data changes, the hash won't match and state is rejected
- **No migration needed for puzzle changes**: Just modify `puzzles.js` and deploy — users automatically get fresh state

**Important**: The hash is computed **per puzzle set**, not for the entire `puzzles.js` file. This means:

- Modifying a future set (e.g., Set 50) will NOT reset today's users' progress (e.g., Set 7)
- Only users who load the modified set will have their state invalidated
- Safe to fix/update future puzzle sets without affecting current players

### When to Bump STORAGE_VERSION

- Schema changes (adding/removing fields)
- NOT needed for puzzle content changes (handled by hash)

### Key Functions (storage.js)

- `generatePuzzleSetHash(puzzleSet)`: Creates a hash from puzzle targets and numbers
- `saveGameState(puzzleSetIndex, state, puzzleSetHash)`: Saves state with hash
- `loadGameState(puzzleSetIndex, expectedHash)`: Loads and validates state against hash

## Puzzle System

The game consists of **5 puzzles** (levels) per daily set. Each puzzle has:

- A unique **target number** to reach
- A set of 6 starting numbers
- A star-based scoring system

### Puzzle Difficulty Progression

| Puzzle | Target Range | Description         |
| ------ | ------------ | ------------------- |
| 1      | 40-99        | Easy (2-digit)      |
| 2      | 40-99        | Easy+ (2-digit)     |
| 3      | 100-500      | Intermediate        |
| 4      | 100-500      | Intermediate+       |
| 5      | 200-999      | Difficult (3-digit) |

### Difficulty Constraints

To ensure puzzles remain challenging, the following constraints are enforced:

| Constraint                   | Value | Applies To       |
| ---------------------------- | ----- | ---------------- |
| Minimum target               | 40    | puzzle1, puzzle2 |
| Maximum single-digit numbers | 3     | puzzle1, puzzle2 |
| No one-step solutions        | N/A   | puzzle2, 3, 4, 5 |

**Rationale:**

- Targets below 40 are too easy to reach with basic operations
- Too many single-digit numbers (4+) make puzzles trivially solvable
- Double-digit helper numbers (10-25) create more interesting arithmetic challenges
- **One-step solutions** are restricted for puzzle2-5, with some exceptions:
  - **Blocked**: Addition, subtraction, division one-steps (too obvious)
  - **Blocked**: Multiplication involving factor ≤ 2 (doubling is too easy)
  - **Blocked**: Multiplication with even products (easier to spot)
  - **Allowed**: Odd × odd = odd multiplication (e.g., `3 × 77 = 231` is harder to spot mentally)

This relaxed rule means `3 × 77 = 231` is acceptable but `2 × 116 = 232` is not.

### Progression Rules

- To unlock the next puzzle, the player must earn **at least 1 star** in the current puzzle
- Players can retry puzzles to improve their star count

### Scoring (per puzzle)

| Stars      | Condition                                |
| ---------- | ---------------------------------------- |
| ⭐⭐⭐ (3) | Exact match — final number equals target |
| ⭐⭐ (2)   | Within 10 of target                      |
| ⭐ (1)     | Within 25 of target                      |
| 0          | More than 25 away from target            |

### State Management for Puzzles

- `currentPuzzle`: Index of the active puzzle (0, 1, 2, 3, or 4)
- `puzzleData`: Array of puzzle configs `{ target, operands, starsEarned }`
- `starsEarned`: Tracks best star count achieved per puzzle

## Puzzle Generation & Validation

### Generation Scripts

- `generate-puzzles.mjs`: Generates new puzzles from the backup file (`puzzles-backup.js`)
- `verify-puzzles.mjs`: Validates all puzzles meet constraints

### Puzzle Constraints

When generating new puzzles, ensure:

1. **Unique targets within each set**: All 5 puzzles in a set must have different target numbers
2. **No identical puzzles across sets**: If two puzzles share the same target, they must have different number sets (when sorted)
3. **Target ranges by puzzle position**:
   - puzzle1: 40-99 (2-digit, easy)
   - puzzle2: 40-99 (2-digit, easy+)
   - puzzle3: 100-500 (3-digit, intermediate)
   - puzzle4: 100-500 (3-digit, intermediate+)
   - puzzle5: 200-999 (3-digit, difficult)
4. **All puzzles must be solvable**: The target must be reachable using the 6 provided numbers with +, -, ×, ÷ operations
5. **Difficulty constraints for puzzle1/puzzle2**:
   - Minimum target is 40 (prevents trivially easy puzzles)
   - Maximum 3 single-digit numbers per puzzle (forces use of double-digit helpers)

### Generation Approach

The `generate-puzzles.mjs` script uses the following strategy:

1. **Read existing puzzles** from `puzzles-backup.js` (the original 3-puzzle structure with `easy`/`intermediate`/`difficult`)
2. **Generate unique targets** for new puzzles (puzzle2 and puzzle4):
   - Track used targets in a Set to ensure uniqueness across all sets
   - Avoid conflicts with existing targets in the same set
   - Use spreading formulas to distribute targets across the valid range
3. **Pre-register existing puzzles** to avoid duplicate number sets:
   - Register puzzle3, puzzle5 numbers before generating new ones
   - Register puzzle1 only if it will be kept as-is (meets difficulty constraints)
4. **Generate numbers in phases**:
   - Phase 1: Generate puzzle2 and puzzle4 numbers first (these have priority)
   - Phase 2: Generate or regenerate puzzle1 numbers
5. **Enforce difficulty constraints** for puzzle1/puzzle2:
   - Regenerate puzzle1 if target < 40 or has > 3 single-digit numbers
   - Use double-digit helpers (10-25) to limit single-digit count
   - Check uniqueness before committing to a target
6. **Generate solvable number sets**:
   - Use seeded random for reproducibility: `seededRandom(target * 1000 + setIndex)`
   - For 2-digit targets: Split target into two addends (a + b = target), fill with double-digit helpers
   - For 3-digit targets: Try to find multiplication pairs first (d × q = target where q ≤ 100), fall back to addition
   - Vary the split strategy based on `setIndex % 3` to create diversity
7. **Shuffle numbers** to avoid predictable patterns
8. **Map old structure to new**: `easy` → `puzzle1`, new → `puzzle2`, `intermediate` → `puzzle3`, new → `puzzle4`, `difficult` → `puzzle5`

### Solvability Algorithm

The verification script uses recursive backtracking to check if a target is reachable:

```javascript
function canReachTarget(numbers, target, depth = 0) {
  if (numbers.some((n) => n === target)) return true;
  if (numbers.length < 2 || depth > 5) return false;

  for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
      if (i === j) continue;
      const a = numbers[i],
        b = numbers[j];
      const remaining = numbers.filter((_, k) => k !== i && k !== j);

      // Try all valid operations
      const results = [a + b, a * b];
      if (a > b) results.push(a - b); // Subtraction only if positive result
      if (b !== 0 && a % b === 0) results.push(a / b); // Division only if integer result

      for (const result of results) {
        if (result === target) return true;
        if (canReachTarget([...remaining, result], target, depth + 1)) return true;
      }
    }
  }
  return false;
}
```

### Running Verification

```bash
# Verify all puzzles meet constraints
node verify-puzzles.mjs

# Expected output:
# ✅ None found - all sets have 5 unique targets
# ✅ All puzzles with same target have different numbers
# ✅ All puzzle2 and puzzle4 puzzles are solvable
```

### Regenerating Puzzles

If you need to regenerate puzzles:

```bash
# 1. Ensure puzzles-backup.js contains the original 3-puzzle structure
# 2. Run the generation script
node generate-puzzles.mjs

# 3. Replace the current puzzles file
mv puzzles-new.js puzzles.js

# 4. Verify the new puzzles
node verify-puzzles.mjs
```

### Data Structure

Each puzzle set in `puzzles.js` follows this structure:

```javascript
{
  puzzle1: { target: 24, numbers: [2, 3, 4, 6, 8, 12] },
  puzzle2: { target: 15, numbers: [3, 7, 5, 2, 4, 6] },
  puzzle3: { target: 220, numbers: [10, 100, 2, 7, 9, 6] },
  puzzle4: { target: 150, numbers: [5, 3, 50, 2, 1, 4] },
  puzzle5: { target: 756, numbers: [7, 9, 12, 25, 50, 100] },
}
```

## Testing Numbers

Default test set: [10, 100, 2, 7, 9, 6] with target answer: 220

## Design Philosophy

- **Functional over Class-based**: Prefer pure functions for arithmetic logic and Signals for state.
- **Command Pattern for History**: Treat moves as data objects to facilitate the Undo (⟲) functionality.
- **Reactive State**: Avoid manual DOM manipulation. State changes must flow through Signals (`@preact/signals`).
- **Strategy Pattern for Operations**: Keep operation logic (Add, Sub, etc.) decoupled from the UI components.
