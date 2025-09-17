export default async function handler(req, res) {
  const deleted = Math.floor(Math.random() * 5); // Simulate
  res.status(200).json({ message: `Cleaned up ${deleted} no-show bookings.` });
}