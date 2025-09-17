import { NextApiRequest, NextApiResponse } from 'next';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { seeker, provider, service, price } = req.body;

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 300]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const draw = (text, y) => {
    page.drawText(text, {
      x: 50, y, size: 14, font, color: rgb(0.2, 0.2, 0.2)
    });
  };

  draw('SkillOnSite Invoice', 260);
  draw(`To: ${seeker}`, 220);
  draw(`Provider: ${provider}`, 200);
  draw(`Service: ${service}`, 180);
  draw(`Amount: $${price}`, 160);
  draw(`Date: ${new Date().toLocaleDateString()}`, 140);

  const pdfBytes = await pdfDoc.save();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=invoice.pdf');
  res.send(Buffer.from(pdfBytes));
}