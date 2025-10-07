import { useEffect, useState } from "react";
import { Loader } from "./Loader";
import { callGeminiAPI } from "./App";

export const Results = ({ questions, answers, onRestart }) => {
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let calculatedScore = 0;
        questions.forEach((q, index) => {
            if(q.correctAnswer === answers[index]){
                calculatedScore++;
            }
        });
        setScore(calculatedScore);
        
        const feedbackPrompt = `The user scored ${calculatedScore} out of ${questions.length} on a quiz. Provide a short, encouraging, one-paragraph feedback message for them.`;
        callGeminiAPI(feedbackPrompt).then(msg => {
            setFeedback(msg);
            setIsLoading(false);
        });
    }, [questions, answers]);

    return (
        <div className="w-full max-w-xl mx-auto p-4 text-center">
            <div className="bg-slate-800 rounded-xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
                <p className="text-gray-400 mb-6">Here's how you did:</p>
                <p className="text-6xl font-extrabold text-sky-400 mb-2">{score} / {questions.length}</p>
                <p className="text-2xl font-bold text-white mb-8">{questions.length > 0 ? Math.round((score / questions.length) * 100) : 0}%</p>
                
                <div className="bg-slate-700 rounded-lg p-4 min-h-[100px] flex items-center justify-center">
                    {isLoading ? (
                        <Loader text="✨ AI is generating personalized feedback..." />
                    ) : (
                        <div>
                            <h3 className="text-lg font-semibold text-sky-400 mb-1">✨ AI Feedback</h3>
                            <p className="text-white italic">"{feedback}"</p>
                        </div>
                    )}
                </div>
            </div>
            <button
                onClick={onRestart}
                className="mt-8 bg-sky-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105"
            >
                Take Another Quiz
            </button>
        </div>
    );
};