const mongoose = require('mongoose');

const wordSchema = new mongoose.Schema({
  content: { type: String, required: true, unique: true },
  type: { type: String, enum: ['vocabulary', 'idiom', 'phrase'], default: 'vocabulary' },
  meaning: { type: String, required: true },
  hindiMeaning: { type: String }, // Add this line
  synonyms: [String],
  antonyms: [String],
  example: String,
  addedBy: { type: String, default: 'global' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Word', wordSchema);