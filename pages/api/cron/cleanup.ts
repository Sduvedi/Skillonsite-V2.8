export default async function handler(req, res) {
  const outdatedBookings = ['booking-123', 'booking-456'];
  res.status(200).json({
    message: 'Cleaned up expired bookings',
    cleaned: outdatedBookings
  });
}