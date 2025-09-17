import { useEffect, useState } from 'react';
import { useSession } from '@supabase/auth-helpers-react';

export default function Dashboard() {
  const session = useSession();
  const [role, setRole] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch('/api/profile');
      const data = await res.json();
      setRole(data.profile?.role);
    };
    fetchProfile();
  }, []);

  if (!session) return <p>Please login to view dashboard.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard ({role})</h1>
      {role === 'seeker' ? (
        <p>Welcome Skill Seeker! You can book services.</p>
      ) : role === 'provider' ? (
        <p>Welcome Provider! Accept bookings from seekers.</p>
      ) : (
        <p>Loading role...</p>
      )}
    </div>
  );
}