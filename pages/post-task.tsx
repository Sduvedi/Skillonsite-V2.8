import { useState } from 'react';

export default function PostTask() {
  const [form, setForm] = useState({ title: '', description: '', location: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    await fetch('/api/tasks/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setSuccess(true);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Post a Task</h1>
      <input className="border w-full mb-2 p-2" placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <textarea className="border w-full mb-2 p-2" placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <input className="border w-full mb-2 p-2" placeholder="Location" onChange={(e) => setForm({ ...form, location: e.target.value })} />
      <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={handleSubmit}>Post Task</button>
      {success && <p className="mt-4 text-green-700">Task posted!</p>}
    </div>
  );
}