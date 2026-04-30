const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateWordData = async (word) => {
  try {
    // UPDATED: Changed model name to gemini-2.5-flash
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); 

    const prompt = `Provide the meaning, 3 synonyms, 3 antonyms, and 1 example sentence for the English word: "${word}". 
    Return the response ONLY as a JSON object with these keys: meaning, synonyms, antonyms, example. 
    Do not include any conversational text or markdown formatting.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();
    
    console.log("--- 🤖 AI Response Received ---");

    const cleanJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    console.log("--- ❌ AI DETAILED ERROR ---");
    console.error("Message:", error.message);
    return null;
  }
};

module.exports = { generateWordData };