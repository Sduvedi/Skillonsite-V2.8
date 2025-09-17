import { useState } from 'react';

export default function AIAdmin() {
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState('');

  const runCommand = async () => {
    const res = await fetch('/api/admin/gpt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command })
    });
    const data = await res.json();
    setOutput(data.reply);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">AI Admin Command Panel</h2>
      <textarea rows={4} className="w-full border p-2" placeholder="e.g. show all users with role seeker"
        onChange={(e) => setCommand(e.target.value)}></textarea>
      <button onClick={runCommand} className="mt-2 px-4 py-2 bg-purple-600 text-white rounded">Run Command</button>
      <pre className="bg-gray-100 mt-4 p-4 whitespace-pre-wrap">{output}</pre>
    </div>
  );
}