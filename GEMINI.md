# Noomer Calculator - AI Coding Guidelines

## Project Overview

Noomer is a a game where 6 numbers are combined using basic arithmetic operations (addition, subtraction, multiplication, division) to reach a target number. The UI allows users to select numbers and operations interactively, with visual feedback and an operation history.

## Architecture

- **Frontend**: Preact with HTM templating and @preact/signals for reactive state management
- **Styling**: Tailwind CSS v4 compiled from `input.css` to `output.css`
- **Dependencies**: ESM imports from esm.sh (Preact, HTM, signals)
- **Build**: Static HTML/CSS/JS served via http-server

## Key Components

- `NumberContainer`: Individual number circles with operation selection UI
- `App`: Main component managing global state (operands, operations, history)
- State signals: `allOperands`, `activeId`, `activeOperation`, `operationHistory`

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

## Development Workflow

```bash
npm run build  # Compile Tailwind CSS (watch mode)
npm run start  # Serve via http-server on localhost
```

## Code Patterns

- Use HTM template literals: `` html`<div>${value}</div>` ``
- Signals for state: `const signal = useSignal(initialValue)`
- Event handlers: `onClick=${(e) => { ... }}`
- Conditional classes: `class="${condition ? 'class1' : 'class2'}"`
- Grid layout: `grid grid-cols-3 gap-x-4 gap-y-10`

## File Structure

- `app.js`: Main application logic and components
- `index.html`: Entry point with import map and script loading
- `input.css`: Tailwind imports
- `output.css`: Compiled styles (auto-generated)

## State Management

Each operand has: `{ initial: number, current: number|null, isVoid: boolean }`

- `initial`: Starting value
- `current`: Result of operations (null means use initial)
- `isVoid`: Hide container after being consumed in operation

## Testing Numbers

Default test set: [10, 100, 2, 7, 9, 6] with target answer: 220
