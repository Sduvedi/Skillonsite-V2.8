export default async function handler(req, res) {
  const { intent } = req.body;
  const reply = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'ai-model',
      messages: [
        { role: 'system', content: 'Extract a task title, description and location from user request' },
        { role: 'user', content: intent }
      ]
    })
  });
  const json = await reply.json();
  res.status(200).json({ result: json.choices[0].message.content });
}