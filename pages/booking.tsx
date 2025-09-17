import { useState } from 'react';
import { useSession } from '@supabase/auth-helpers-react';

export default function BookingPage() {
  const session = useSession();
  const [form, setForm] = useState({ provider_id: '', service: '', scheduled_time: '' });
  const handleSubmit = async () => {
    await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <input type="text" placeholder="Provider ID" onChange={(e) => setForm({ ...form, provider_id: e.target.value })} />
      <input type="text" placeholder="Service" onChange={(e) => setForm({ ...form, service: e.target.value })} />
      <input type="datetime-local" onChange={(e) => setForm({ ...form, scheduled_time: e.target.value })} />
      <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">Book</button>
    </div>
  );
}