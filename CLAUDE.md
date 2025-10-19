# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React quiz application built with Vite that fetches trivia questions from the Open Trivia Database API. The app is a single-page application with three main screens: start screen, quiz screen, and results screen.

## Commands

### Development
```bash
npm run dev
```
Starts the Vite dev server with hot module replacement (HMR).

### Build
```bash
npm run build
```
Creates a production build in the `dist/` directory.

### Linting
```bash
npm run lint
```
Runs ESLint on all JavaScript and JSX files. The configuration enforces React Hooks rules and React Refresh rules for optimal development.

### Preview
```bash
npm run preview
```
Locally preview the production build.

## Architecture

### Application Structure
The entire application is a single-component architecture with all logic contained in `src/App.jsx`. State management uses React hooks (`useState`) to manage:
- Quiz questions fetched from the API
- Current question index
- Score tracking
- UI states (loading, started, showResult)
- User selections

### Data Flow
1. **Start screen**: User selects number of questions (5, 10, or 15)
2. **Fetch**: `fetchQuestions()` calls Open Trivia Database API with selected amount
3. **Question formatting**: API responses are transformed to randomize answer positions (correct answer inserted at random index among incorrect answers)
4. **Quiz progression**: `handleAnswer()` validates answers with 1-second delay, updates score, and advances to next question
5. **Results**: Final screen displays score with options to restart or return to start

### API Integration
- Endpoint: `https://opentdb.com/api.php?amount=${amount}&type=multiple`
- Question format: Questions and answers contain HTML entities (rendered using `dangerouslySetInnerHTML`)
- Answer randomization: Correct answers are randomly positioned among options to prevent pattern recognition

### Styling
Uses Tailwind CSS with utility classes. The configuration (tailwind.config.js) scans `index.html` and all `.js/.jsx/.ts/.tsx` files in `src/`. PostCSS processes Tailwind directives in `src/index.css`.

### State Management Pattern
No external state management library is used. All state is local to the App component using React hooks. Key state variables:
- `questions`: Array of formatted question objects with `question`, `options`, `answer` fields
- `current`: Index of current question being displayed
- `score`: Running total of correct answers
- `selected`: Tracks user's selection for visual feedback
- `started`: Controls which screen is displayed
- `showResult`: Switches between quiz and results view

### ESLint Configuration
Custom rule: `'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }]` allows unused variables starting with uppercase or underscore (useful for React components and constants).
