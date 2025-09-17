import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', bookings: 12 },
  { name: 'Feb', bookings: 18 },
  { name: 'Mar', bookings: 24 },
  { name: 'Apr', bookings: 31 }
];

export default function AdminAnalytics() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Booking Analytics</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="bookings" fill="#3182CE" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}