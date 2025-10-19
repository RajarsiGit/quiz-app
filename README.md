# Quiz App

A modern, interactive quiz application built with React and Vite that fetches trivia questions from the Open Trivia Database API.

## Features

- **Dynamic Question Loading**: Fetch trivia questions from the Open Trivia Database API
- **Customizable Quiz Length**: Choose between 5, 10, or 15 questions
- **Real-time Feedback**: Instant visual feedback on correct/incorrect answers
- **Score Tracking**: Track your performance throughout the quiz
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **Smooth Transitions**: Enhanced user experience with timed transitions

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Open Trivia Database API** - Question source

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd quiz-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

### `npm run dev`
Starts the development server with hot module replacement (HMR).

### `npm run build`
Creates an optimized production build in the `dist/` directory.

### `npm run lint`
Runs ESLint to check code quality and enforce coding standards.

### `npm run preview`
Locally preview the production build.

## How to Play

1. **Start Screen**: Select the number of questions you want to answer (5, 10, or 15)
2. **Click "Start Quiz"**: Questions will be fetched from the API
3. **Answer Questions**: Click on your chosen answer
   - Green indicates the correct answer
   - Red indicates your incorrect selection
   - After selecting, wait 1 second before the next question appears
4. **View Results**: See your final score
5. **Play Again**: Choose to restart with new questions or return to the start screen

## Project Structure

```
quiz-app/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   ├── index.css        # Global styles with Tailwind directives
│   └── App.css          # Component-specific styles (if any)
├── public/              # Static assets
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── eslint.config.js     # ESLint configuration
└── package.json         # Project dependencies and scripts
```

## Configuration

### ESLint
The project uses ESLint with custom rules for React development:
- React Hooks rules enforcement
- React Refresh compatibility
- Custom rule to allow unused variables starting with uppercase or underscore

### Tailwind CSS
Tailwind is configured to scan all HTML and JSX/TSX files in the `src/` directory for class names.

## API Reference

This app uses the [Open Trivia Database API](https://opentdb.com/):
- **Endpoint**: `https://opentdb.com/api.php`
- **Parameters**:
  - `amount`: Number of questions (5, 10, or 15)
  - `type`: Multiple choice questions only

## Browser Support

Modern browsers with ES6+ support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Trivia questions provided by [Open Trivia Database](https://opentdb.com/)
- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
