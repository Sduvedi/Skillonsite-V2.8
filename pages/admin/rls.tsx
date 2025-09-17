import { useEffect, useState } from 'react';

export default function RLSViewer() {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    fetch('/api/admin/rls').then(res => res.json()).then(setPolicies);
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">RLS Policies (Preview)</h1>
      <ul className="list-disc ml-6 space-y-2">
        {policies.map((p, i) => (
          <li key={i}><code>{p}</code></li>
        ))}
      </ul>
    </div>
  );
}