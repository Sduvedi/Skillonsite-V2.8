export default async function handler(req, res) {
  const { command } = req.body;
  const gptRes = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'ai-model',
      messages: [{ role: 'system', content: 'You are an admin SQL assistant for Supabase Postgres DB.' },
                 { role: 'user', content: command }]
    })
  });

  const data = await gptRes.json();
  res.status(200).json({ reply: data.choices[0].message.content });
}