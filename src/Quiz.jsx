import { useState } from "react";
import { Loader } from "./Loader";
import { ProgressBar } from "./ProgressBar";

export const Quiz = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const totalQuestions = questions.length;

  const handleSelectAnswer = (option) => {
    setAnswers({ ...answers, [currentQuestionIndex]: option });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  if (totalQuestions === 0) {
    return <Loader text="Preparing your quiz..." />;
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6">
      <ProgressBar current={currentQuestionIndex + 1} total={totalQuestions} />
      <div className="bg-slate-800 rounded-xl shadow-2xl p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-400 mb-2">
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </h2>
        <p className="text-2xl font-bold text-white mb-6 min-h-[84px]">
          {currentQuestion.question}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelectAnswer(option)}
              className={`p-4 rounded-lg text-left text-white font-medium transition-colors duration-200 ${
                answers[currentQuestionIndex] === option
                  ? "bg-sky-600 ring-2 ring-sky-300"
                  : "bg-slate-700 hover:bg-slate-600"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
          className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        {currentQuestionIndex < totalQuestions - 1 ? (
          <button
            onClick={handleNext}
            className="bg-sky-500 text-white font-bold py-2 px-8 rounded-lg shadow-md hover:bg-sky-600"
          >
            Next
          </button>
        ) : (
          <button
            onClick={() => onComplete(answers)}
            className="bg-green-500 text-white font-bold py-2 px-8 rounded-lg shadow-md hover:bg-green-600"
          >
            Finish
          </button>
        )}
      </div>
    </div>
  );
};
