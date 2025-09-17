export default async function handler(req, res) {
  const now = new Date().toISOString();
  const message = `Scheduled email sent at ${now}`;
  const to = req.body.to || 'admin@skillonsite.co.nz';

  const response = await fetch('/api/email/reminder', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to,
      subject: 'Scheduled Reminder',
      body: message
    })
  });

  const result = await response.json();
  res.status(200).json({ message: 'Scheduled email dispatched', result });
}