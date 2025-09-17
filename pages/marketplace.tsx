import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Marketplace() {
  const [providers, setProviders] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    fetch('/api/providers').then(res => res.json()).then(setProviders);
  }, []);

  const handleSearch = async () => {
    const res = await fetch(`/api/search?q=${q}`);
    const data = await res.json();
    setProviders(data);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Service Marketplace</h1>
      <input className="border px-4 py-2 w-full mb-4" placeholder="Search by name or service..." value={q} onChange={(e) => setQ(e.target.value)} />
      <button onClick={handleSearch} className="mb-6 bg-blue-600 text-white px-4 py-2 rounded">Search</button>
      <div className="space-y-4">
        {providers.map((p) => (
          <div key={p.id} className="p-4 border rounded shadow">
            <h3 className="text-lg font-semibold">{p.full_name}</h3>
            <p>{p.service}</p>
            <Link href={{ pathname: '/booking', query: { provider_id: p.id, service: p.service || 'Service' } }} className="text-blue-600 underline mt-2 inline-block">Book Now</Link>
          </div>
        ))}
      </div>
    </div>
  );
}