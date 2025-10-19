import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  const { question, answer } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: "You are an English teacher providing clear feedback in English and Greek." },
        { role: "user", content: `
Evaluate the student's answer: "${question}"
Student's answer: "${answer}"
- If fully correct: "Σωστά ✅", Correct answer: "...", Meaning: "..."
- If incorrect: "Λάθος ❌", Correct answer: "...", Meaning: "..."
Do not add anything else.
` }
      ],
      max_tokens: 200,
    });

    const feedback = response.choices[0].message.content.trim();
    res.status(200).json({ feedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ feedback: 'Failed to check answer.' });
  }
}
