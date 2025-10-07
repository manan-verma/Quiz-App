import React, { useState, useEffect } from "react";
import { TopicSelection } from "./TopicSelection";
import { Results } from "./Results";
import { Quiz } from "./Quiz";
import { Loader } from "./Loader";

export const callGeminiAPI = async (prompt, generationConfig = {}) => {
  const apiKey = "AIzaSyDn_3_AJZL2fPrba1ksYyJkhVebTWodeEk"; // Left empty, will be handled by the environment
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig,
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`API call failed with status: ${response.status}`);
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error("Failed to extract text from API response.");
    }
    return text;
  } catch (error) {
    console.error("Gemini API call error:", error);
    // Fallback or error message
    return "Sorry, the AI is currently unavailable. Please try again later.";
  }
};

export default function App() {
  const [gameState, setGameState] = useState("topic"); // 'topic', 'loading', 'quiz', 'results'
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [loadingText, setLoadingText] = useState("");
  const [suggestedTopics, setSuggestedTopics] = useState([]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  const handleTopicSelect = (topic) => {
    setLoadingText(`✨ AI is crafting your ${topic} quiz...`);
    setGameState("loading");

    const prompt = `Generate 5 multiple-choice quiz questions about "${topic}". Ensure each question has 4 options. The correct answer must be one of the options.`;

    const generationConfig = {
      responseMimeType: "application/json",
      responseSchema: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            question: { type: "STRING" },
            options: { type: "ARRAY", items: { type: "STRING" } },
            correctAnswer: { type: "STRING" },
          },
          required: ["question", "options", "correctAnswer"],
        },
      },
    };

    callGeminiAPI(prompt, generationConfig).then((jsonString) => {
      try {
        const parsedQuestions = JSON.parse(jsonString);
        setQuestions(parsedQuestions);
        setGameState("quiz");
      } catch (e) {
        console.error("Failed to parse questions JSON:", e);
        // Handle error, maybe show a message to the user
        setGameState("topic");
      }
    });
  };

  const handleSuggestTopic = () => {
    setIsSuggesting(true);
    const existingTopics = [
      "Wellness",
      "Tech Trends",
      "World History",
      "Space Exploration",
      ...suggestedTopics,
    ].join(", ");
    const prompt = `Suggest one fun, interesting, and unique quiz topic that is not in this list: ${existingTopics}. Respond with only the topic name.`;

    callGeminiAPI(prompt).then((topic) => {
      if (topic && !suggestedTopics.includes(topic)) {
        setSuggestedTopics((prev) => [...prev, topic.replace(/"/g, "").trim()]);
      }
      setIsSuggesting(false);
    });
  };

  const handleQuizComplete = (answers) => {
    setUserAnswers(answers);
    setGameState("results");
  };

  const handleRestart = () => {
    setGameState("topic");
    setQuestions([]);
    setUserAnswers({});
  };

  const renderContent = () => {
    switch (gameState) {
      case "loading":
        return <Loader text={loadingText} />;
      case "quiz":
        return <Quiz questions={questions} onComplete={handleQuizComplete} />;
      case "results":
        return (
          <Results
            questions={questions}
            answers={userAnswers}
            onRestart={handleRestart}
          />
        );
      case "topic":
      default:
        return (
          <TopicSelection
            onTopicSelect={handleTopicSelect}
            onSuggestTopic={handleSuggestTopic}
            suggestedTopics={suggestedTopics}
            isSuggesting={isSuggesting}
          />
        );
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-center font-sans p-4">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-white">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
            AI Quiz Generator
          </span>
        </h1>
        <p className="text-gray-400 mt-2">
          An interactive quiz experience powered by Gemini
        </p>
      </header>
      <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
    </div>
  );
}
