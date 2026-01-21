# Noomer Calculator - AI Coding Guidelines

## Project Overview

Noomer is a a game where 6 numbers are combined using basic arithmetic operations (addition, subtraction, multiplication, division) to reach a target number. The UI allows users to select numbers and operations interactively, with visual feedback and an operation history.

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
npm run start    # Serve dist/ via http-server (for deployment)
```

## Code Patterns

- Use HTM template literals: `` html`<div>${value}</div>` ``
- Signals for state: `const signal = useSignal(initialValue)`
- Event handlers: `onClick=${(e) => { ... }}`
- Conditional classes: `class="${condition ? 'class1' : 'class2'}"`
- Grid layout: `grid grid-cols-3 gap-x-4 gap-y-10`

## File Structure

- `app.jsx`: Main application logic and components
- `puzzles.js`: 92 puzzle sets with 5 puzzles each, helper functions (`getPuzzleSet`, `getTodaysPuzzleSet`, `getTotalSets`), one set per day (Eastern Time),
  so we have 92 days worth of puzzles. Will loop back to start after that.
- `index.html`: Entry point (Vite handles module loading)
- `input.css`: Tailwind CSS entry file (imported directly in JS)
- `vite.config.js`: Vite configuration (if present)

## State Management

Each operand has: `{ initial: number, current: number|null, isVoid: boolean }`

- `initial`: Starting value
- `current`: Result of operations (null means use initial)
- `isVoid`: Hide container after being consumed in operation

## Puzzle System

The game consists of **5 puzzles** (levels) per daily set. Each puzzle has:

- A unique **target number** to reach
- A set of 6 starting numbers
- A star-based scoring system

### Puzzle Difficulty Progression

| Puzzle | Target Range | Description         |
| ------ | ------------ | ------------------- |
| 1      | 10-99        | Easy (2-digit)      |
| 2      | 10-99        | Easy+ (2-digit)     |
| 3      | 100-500      | Intermediate        |
| 4      | 100-500      | Intermediate+       |
| 5      | 200-999      | Difficult (3-digit) |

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

## Testing Numbers

Default test set: [10, 100, 2, 7, 9, 6] with target answer: 220

## Design Philosophy

- **Functional over Class-based**: Prefer pure functions for arithmetic logic and Signals for state.
- **Command Pattern for History**: Treat moves as data objects to facilitate the Undo (⟲) functionality.
- **Reactive State**: Avoid manual DOM manipulation. State changes must flow through Signals (`@preact/signals`).
- **Strategy Pattern for Operations**: Keep operation logic (Add, Sub, etc.) decoupled from the UI components.
