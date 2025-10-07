

export const TopicSelection = ({ onTopicSelect, onSuggestTopic, suggestedTopics, isSuggesting }) => {
  const topics = ["Wellness", "Tech Trends", "World History", "Space Exploration"];
  
  return (
    <div className="text-center p-4 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-white">Choose a Quiz Topic</h1>
      <div className="flex flex-wrap justify-center gap-4">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => onTopicSelect(topic)}
            className="bg-sky-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105"
          >
            {topic}
          </button>
        ))}
         {suggestedTopics.map((topic) => (
          <button
            key={topic}
            onClick={() => onTopicSelect(topic)}
            className="bg-purple-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-purple-600 transition-transform transform hover:scale-105"
          >
           ✨ {topic}
          </button>
        ))}
      </div>
       <div className="mt-8">
         <button 
           onClick={onSuggestTopic}
           disabled={isSuggesting}
           className="bg-amber-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-amber-600 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-wait"
         >
           {isSuggesting ? 'Thinking...' : '✨ Suggest a Topic'}
         </button>
       </div>
    </div>
  );
};