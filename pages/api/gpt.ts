export default async function handler(req, res) {
  const { message } = req.body;
  const completion = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'ai-model',
      messages: [{ role: 'user', content: message }]
    })
  });

  const data = await completion.json();
  res.status(200).json({ reply: data.choices[0].message.content });
}