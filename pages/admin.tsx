import { useEffect, useState } from 'react';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('/api/admin/users').then(res => res.json()).then(setUsers);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
      <table className="w-full text-left border">
        <thead><tr><th>Name</th><th>Role</th></tr></thead>
        <tbody>
          {users.map(u => <tr key={u.id}><td>{u.full_name}</td><td>{u.role}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}