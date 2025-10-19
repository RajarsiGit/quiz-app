import { useState } from "react";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [started, setStarted] = useState(false);
  const [numQuestions, setNumQuestions] = useState(5);

  const fetchQuestions = async (amount) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://opentdb.com/api.php?amount=${amount}&type=multiple`
      );
      const data = await res.json();
      const formatted = data.results.map((q) => {
        const options = [...q.incorrect_answers];
        const randomIndex = Math.floor(Math.random() * 4);
        options.splice(randomIndex, 0, q.correct_answer);
        return {
          question: q.question,
          options,
          answer: q.correct_answer,
        };
      });
      setQuestions(formatted);
    } catch (err) {
      console.error("Failed to fetch questions", err);
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = () => {
    fetchQuestions(numQuestions);
    setStarted(true);
    setCurrent(0);
    setScore(0);
    setShowResult(false);
    setSelected(null);
  };

  const handleAnswer = (option) => {
    setSelected(option);
    setTimeout(() => {
      if (option === questions[current].answer) setScore(score + 1);
      const next = current + 1;
      if (next < questions.length) setCurrent(next);
      else setShowResult(true);
      setSelected(null);
    }, 1000);
  };

  const getButtonColor = (option) => {
    if (!selected) return "bg-blue-500 hover:bg-blue-600 cursor-pointer";
    if (option === questions[current].answer)
      return "bg-green-500 cursor-pointer";
    if (option === selected) return "bg-red-500 cursor-pointer";
    return "bg-blue-500 opacity-50 cursor-not-allowed";
  };

  const restartQuiz = () => {
    setStarted(false);
    setQuestions([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg text-gray-700">Loading questions...</p>
      </div>
    );
  }

  // Start Screen
  if (!started) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-4 text-center">
        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Welcome to the Quiz App 🧠
          </h1>
          <p className="text-gray-600 mb-8">
            Choose number of questions and start your quiz!
          </p>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-semibold">
              Select Number of Questions
            </label>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className="border border-gray-300 rounded-lg p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
            </select>
          </div>
          <button
            onClick={startQuiz}
            className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition cursor-pointer text-lg"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg text-center">
        {!showResult ? (
          <>
            <h2 className="text-2xl font-semibold mb-4">
              Question {current + 1}/{questions.length}
            </h2>
            <p
              className="text-lg mb-6"
              dangerouslySetInnerHTML={{ __html: questions[current].question }}
            ></p>
            <div className="flex flex-col space-y-3">
              {questions[current].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => !selected && handleAnswer(option)}
                  className={`${getButtonColor(
                    option
                  )} text-white py-2 rounded-xl transition`}
                  dangerouslySetInnerHTML={{ __html: option }}
                />
              ))}
            </div>
          </>
        ) : (
          // End Screen
          <div>
            <h2 className="text-2xl font-semibold mb-4">Quiz Completed 🎉</h2>
            <p className="text-lg mb-6">
              You scored <strong>{score}</strong> out of{" "}
              <strong>{questions.length}</strong>
            </p>
            <div className="flex flex-col space-y-3">
              <button
                onClick={restartQuiz}
                className="bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 transition cursor-pointer"
              >
                Play Again
              </button>
              <button
                onClick={() => setStarted(false)}
                className="bg-gray-500 text-white px-6 py-2 rounded-xl hover:bg-gray-600 transition cursor-pointer"
              >
                Exit to Start
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
