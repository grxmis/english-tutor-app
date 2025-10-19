import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  const { level = 'Beginner', translate = false } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an English teacher creating short, simple sentences or questions."
        },
        {
          role: "user",
          content: `Generate a single English question or sentence suitable for ${level} level. Keep it short (max 8-12 words).`
        }
      ],
      max_tokens: 50,
    });

    const question = response.choices[0].message.content.trim();

    let translation = '';
    if (translate) {
      const transResponse = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: "system", content: "Translate English sentences to Greek." },
          { role: "user", content: `Translate: "${question}"` }
        ],
        max_tokens: 50,
      });
      translation = transResponse.choices[0].message.content.trim();
    }

    res.status(200).json({ question, translation });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate question' });
  }
}
