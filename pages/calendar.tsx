import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function CalendarPage() {
  const router = useRouter();
  const provider_id = router.query.provider_id || 'prov-1';
  const [slots, setSlots] = useState([]);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    fetch(`/api/availability?provider_id=${provider_id}`)
      .then((res) => res.json())
      .then(setSlots);
  }, [provider_id]);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Live Booking Slots</h2>
      <div className="grid grid-cols-2 gap-4">
        {slots.map((time) => (
          <button
            key={time}
            className={`border px-4 py-2 rounded ${selected === time ? 'bg-green-500 text-white' : 'bg-white'}`}
            onClick={() => setSelected(time)}
          >
            {time}
          </button>
        ))}
      </div>
      {selected && <p className="mt-4 text-green-700">Selected: {selected}</p>}
    </div>
  );
}