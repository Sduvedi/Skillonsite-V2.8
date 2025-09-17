import { useState } from 'react';

export default function AssistTask() {
  const [intent, setIntent] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const handleAsk = async () => {
    const res = await fetch('/api/tasks/assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ intent })
    });
    const data = await res.json();
    setSuggestion(data.result);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Let Smart Assistant Help You Post a Task</h2>
      <textarea className="w-full border p-2 mb-2" rows={4} placeholder="e.g. I need someone to fix my leaky tap in Kilbirnie" onChange={(e) => setIntent(e.target.value)} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleAsk}>Suggest</button>
      {suggestion && <pre className="mt-4 bg-gray-100 p-3 whitespace-pre-wrap">{suggestion}</pre>}
    </div>
  );
}