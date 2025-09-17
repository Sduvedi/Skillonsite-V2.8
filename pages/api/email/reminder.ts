export default async function handler(req, res) {
  const { to, subject, body } = req.body;
  const send = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: 'SkillOnSite <no-reply@skillonsite.co.nz>',
      to,
      subject,
      html: `<p>${body}</p>`
    })
  });

  const result = await send.json();
  res.status(200).json(result);
}