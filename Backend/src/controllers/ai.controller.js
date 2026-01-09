
const generateContent = require('../services/ai.service'); // not .generateContent

module.exports.getReview = async (req, res) => {
  const code = req.body.code;
  if (!code) return res.status(400).json({ error: 'Prompt is required' });

  try {
    const response = await generateContent(code);
    res.send({ response });
  } catch (err) {
    console.error("Error generating AI response:", err);
    res.status(500).json({ error: "AI service failed" });
  }
};
// Note: The error handling is basic; you might want to improve it based on your application's needs.
