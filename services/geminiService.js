const axios = require('axios');

async function classifyItem(description) {
  const prompt = `Classify this lost item: ${description}`;

  const response = await axios.post(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    {
      contents: [{ parts: [{ text: prompt }] }]
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`
      }
    }
  );

  return response.data.candidates[0].content.parts[0].text;
}

module.exports = classifyItem;