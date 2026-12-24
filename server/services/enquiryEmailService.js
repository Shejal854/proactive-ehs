import nodemailer from 'nodemailer';

export async function notifyNewEnquiry(enquiry) {
  if (!process.env.SMTP_HOST) {
    console.warn('SMTP not set: enquiry saved but not emailed');
    return;
  }

  try {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
    await transport.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.MAIL_TO,
      replyTo: enquiry.email,
      subject: 'New website enquiry',
      text: Object.entries(enquiry).map(([key, value]) => `${key}: ${value}`).join('\n')
    });
  } catch (error) {
    console.error('Email failed:', error.message);
  }
}
