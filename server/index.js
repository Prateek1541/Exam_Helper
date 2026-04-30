require('dotenv').config();
const Word = require('./models/Word');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { generateWordData } = require('./utils/gemini'); // Make sure this line is here!

const app = express();
const PORT = process.env.PORT || 5000;

console.log("--- 🚀 AI Exam Prep Server Starting ---");

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('🔥 SUCCESS: Database connected!'))
  .catch((err) => console.error('❌ CONNECTION ERROR:', err.message));

// --- ROUTES ---

// 1. Basic Health Check
app.get('/', (req, res) => {
  res.send('Server is alive and connected!');
});

// 2. AI Explain Route
app.post('/api/ai/explain', async (req, res) => {
  try {
    const { word } = req.body;
    const normalizedWord = word.trim().toLowerCase();

    // 1. Check if word already exists in our Database
    const existingWord = await Word.findOne({ content: normalizedWord });
    
    if (existingWord) {
      console.log(`📦 Word "${normalizedWord}" found in Database. Serving from cache...`);
      return res.json(existingWord);
    }

    // 2. If not in DB, call the AI
    console.log(`🤖 AI is explaining new word: ${normalizedWord}`);
    const aiData = await generateWordData(normalizedWord);
    
    if (aiData) {
      const newWord = new Word({
        content: normalizedWord,
        meaning: aiData.meaning,
        hindiMeaning: aiData.hindiMeaning, // MUST ADD THIS LINE
        synonyms: aiData.synonyms,
        antonyms: aiData.antonyms,
        example: aiData.example,
        type: 'vocabulary'
      });

      await newWord.save();
      console.log(`✅ Word "${normalizedWord}" saved to Database!`);
      
      res.json(newWord);
    } else {
      res.status(500).json({ error: "AI failed to generate data" });
    }
  } catch (error) {
    console.error("Route Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
app.listen(PORT, () => {
  console.log(`✅ Server is sprinting on port ${PORT}`);
});