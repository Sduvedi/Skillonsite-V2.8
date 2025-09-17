import { useState } from 'react';

export default function Assistant() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');

  const ask = async () => {
    const res = await fetch('/api/gpt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input })
    });
    const data = await res.json();
    setResponse(data.reply);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <textarea
        className="w-full border p-2"
        rows={4}
        placeholder="Ask something..."
        onChange={(e) => setInput(e.target.value)}
      ></textarea>
      <button onClick={ask} className="mt-2 px-4 py-2 bg-green-600 text-white rounded">Ask AI</button>
      <div className="mt-4 whitespace-pre-line bg-gray-100 p-4 rounded">{response}</div>
    </div>
  );
}