What i have made?
I have build a slick, single-page quiz app that uses AI to generate questions and feedback in real-time.
I took help of gemini api for generating questions of quiz, and then after answering questions then an ai gnerated output is generated.

2.List bugs or limitations and how you'd improve them with more time.
Right now, if the Gemini API call fails, the user gets stuck on the loading screen without a clear error message. With more time, I'd add a proper pop-up to handle that gracefully. Also, if you refresh the page mid-quiz, your progress is lost. I'd fix that by saving the current state in the browser's local storage.

3.extra feature i have added:
The biggest extra feature is the "Suggest a Topic" button, which uses the AI to add a bit of fun.

4.Extra features i could add if i get more time?
built the app with a clean, responsive dark mode theme to make it easy on the eyes. I also added some small animations, like the progress bar filling smoothly and buttons scaling on hover, to make it feel more alive. 



<!-- ALL PROMPTS I HAVE USED -->
<!-- All these prompts are given to gemini to generate quiz, feedback and random topics:

Feedback generating prompt:
feedbackPrompt = `The user scored ${calculatedScore} out of ${questions.length} on a quiz. Provide a short, encouraging, one-paragraph feedback message for them.`;

Quiz generating prompt:
const prompt = `Generate 5 multiple-choice quiz questions about "${topic}". Ensure each question has 4 options. The correct answer must be one of the options.`;

Prompt for generating unique random topics:
const prompt = `Suggest one fun, interesting, and unique quiz topic that is not in this list: ${existingTopics}.
     -->
