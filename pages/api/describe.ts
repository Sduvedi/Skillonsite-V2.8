export default async function handler(req, res) {
  const { service } = req.body;
  const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'ai-model',
      messages: [
        { role: 'system', content: 'Generate one-line catchy service descriptions' },
        { role: 'user', content: `Describe a service: ${service}` }
      ]
    })
  });

  const json = await openaiRes.json();
  res.status(200).json({ summary: json.choices[0].message.content });
}