import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Crée le transporteur Nodemailer
    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: 'haverfrost@gmail.com',       // Ton email
        pass: process.env.EMAIL_PASS         // App Password Gmail
      }
    });

    // Envoi du mail
    await transporter.sendMail({
      from: email,                           // L'adresse de l'expéditeur (l'utilisateur)
      to: 'haverfrost@gmail.com',            // Destinataire (toi)
      subject: `Contact Form Submission from ${name}`,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    });

    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Email could not be sent' });
  }
}
