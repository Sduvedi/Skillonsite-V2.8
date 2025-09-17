import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export default async function handler(req, res) {
  const { seeker, provider, service, email } = req.body;

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 300]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const draw = (text, y) => page.drawText(text, { x: 50, y, size: 14, font, color: rgb(0, 0, 0) });
  draw('Booking Confirmation', 260);
  draw(`Service: ${service}`, 220);
  draw(`Seeker: ${seeker}`, 200);
  draw(`Provider: ${provider}`, 180);
  draw(`Date: ${new Date().toLocaleDateString()}`, 160);

  const pdfBytes = await pdfDoc.save();
  const base64 = Buffer.from(pdfBytes).toString('base64');

  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/email/reminder`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to: email,
      subject: 'Booking Confirmed',
      body: `<p>Your booking with ${provider} for ${service} is confirmed.</p><p><a href="data:application/pdf;base64,${base64}" target="_blank">Download Confirmation</a></p>`
    })
  });

  res.status(200).json({ message: 'Booking confirmation sent' });
}