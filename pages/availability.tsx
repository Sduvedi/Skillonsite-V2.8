import { useEffect, useState } from 'react';

export default function Availability() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    fetch('/api/availability?provider_id=prov-1')
      .then(res => res.json())
      .then(setSlots);
  }, []);

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Real-time Availability</h2>
      <ul className="space-y-2">
        {slots.map((s, i) => (
          <li key={i} className={`p-2 border rounded ${s.available ? 'bg-green-100' : 'bg-red-100'}`}>
            {s.time} - {s.available ? 'Available' : 'Booked'}
          </li>
        ))}
      </ul>
    </div>
  );
}