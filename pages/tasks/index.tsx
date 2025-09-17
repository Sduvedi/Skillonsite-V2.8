import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('/api/tasks/all').then(res => res.json()).then(setTasks);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Latest Tasks</h1>
      {tasks.map((task) => (
        <div key={task.id} className="border p-4 mb-4 rounded shadow">
          <h3 className="font-semibold text-lg">{task.title}</h3>
          <p>{task.description}</p>
          <p className="text-sm text-gray-500">{task.location}</p>
          <Link href={`/tasks/${task.id}`} className="text-blue-600 underline">Make an Offer</Link>
        </div>
      ))}
    </div>
  );
}