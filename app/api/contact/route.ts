import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { CARS, ROUTES } from '@/app/rna-transport/data';

export async function POST(request: Request) {
  try {
    if ((request.headers.get('content-type') || '').includes('multipart/form-data')) {
      return await handleTransportForm(await request.formData());
    }

    const data = await request.json();
    const { name, email, phone, reason, stayDetails, message, sourcePage } = data;

    let toEmail = '';
    switch (sourcePage) {
      case 'condotels':
        toEmail = 'condotel@rna-ksa.com';
        break;
      case 'production':
        toEmail = 'production@rna-ksa.com';
        break;
      case 'services':
        toEmail = 'services@rna-ksa.com';
        break;
      case 'traders':
        toEmail = 'contact@rna-ksa.com';
        break;
      case 'transport':
        toEmail = 'transport@rna-ksa.com';
        break;

      case 'travels':
        toEmail = 'travels@rna-ksa.com';
        break;
      default:
        toEmail = 'contact@rna-ksa.com';
    }

    const port = Number(process.env.SMTP_PORT);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });


    let htmlContent = `
      <h3>New Contact Form Submission</h3>
      <p><strong>Source Page:</strong> ${sourcePage}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Reason for Contact:</strong> ${reason || 'Not specified'}</p>
    `;

    if (stayDetails) {
      htmlContent += `<p><strong>Stay Details:</strong> ${stayDetails}</p>`;
    }

    htmlContent += `
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `;

    // Send the email
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: toEmail,
      replyTo: email,
      subject: `New Submission from ${name} on ${sourcePage} page`,
      html: htmlContent,
    });

    return NextResponse.json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message.' },
      { status: 500 }
    );
  }
}



// ---------- RNA Transport booking ----------

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const MAX_PAYMENT_BYTES = 4 * 1024 * 1024;
const PAYMENT_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

async function handleTransportForm(form: FormData) {
  const str = (k: string) => String(form.get(k) ?? '').trim();
  const bad = (error: string) =>
    NextResponse.json({ success: false, error }, { status: 400 });

  const name = str('name');
  const email = str('email');
  const phone = str('phone');
  const date = str('date');
  const time = str('time');
  if (!name || !email || !phone || !date || !time) return bad('Missing required fields.');

  const route = ROUTES.find((r) => r.id === str('routeId'));
  const car = CARS.find((c) => c.id === str('carId'));
  if (!route || !car) return bad('Please select a valid route and car.');
  const fare = route.fares[car.id];

  const method = str('paymentMethod');
  if (method !== 'bank' && method !== 'cash') return bad('Please choose a payment method.');

  let attachment: { filename: string; content: Buffer; contentType: string } | undefined;
  if (method === 'bank') {
    const file = form.get('payment');
    if (!(file instanceof File) || file.size === 0) {
      return bad('Please upload your payment screenshot or PDF.');
    }
    const ext = PAYMENT_TYPES[file.type];
    if (!ext) return bad('Payment proof must be a JPG, PNG, WEBP or PDF file.');
    if (file.size > MAX_PAYMENT_BYTES) return bad('Payment file is too large (max 4MB).');
    attachment = {
      filename: `payment-proof.${ext}`,
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
    };
  }

  const bookingNumber = String(Date.now()).slice(-6);
  const [y, m, d] = date.split('-');
  const displayDate = y && m && d ? `${d}/${m}/${y}` : date;
  const paymentTerms =
    method === 'bank' ? 'Online bank transfer (proof attached)' : 'Pay in cash to the driver';

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7">
      <p>Dear Captain :</p>
      <p>You have a new reservation whose details are as follows:</p>
      <p>
        <strong>Booking number :</strong> ${bookingNumber}<br/>
        <strong>Date :</strong> ${esc(displayDate)}<br/>
        <strong>Time :</strong> ${esc(time)}<br/>
        <strong>Route :</strong> ${esc(route.label)}<br/>
        <strong>Car Type :</strong> ${esc(car.name)} (${car.seats} seats)<br/>
        <strong>Fare :</strong> ${fare} SR<br/>
        <strong>Guest Name :</strong> ${esc(name)}<br/>
        <strong>Guest Mobile :</strong> ${esc(phone)}<br/>
        <strong>Payment Terms :</strong> ${esc(paymentTerms)}<br/>
        <strong>Flight No :</strong> ${esc(str('flightNo') || 'N/A')}
      </p>
      <hr/>
      <p>
        <strong>Guest Email :</strong> ${esc(email)}<br/>
        <strong>Notes :</strong> ${esc(str('message') || 'None')}
      </p>
    </div>
  `;

  const port = Number(process.env.SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: 'transport@rna-ksa.com',
      replyTo: email,
      subject: `New Transport Booking #${bookingNumber} - ${name}`,
      attachments: attachment ? [attachment] : [],
      html,
    });
  } catch (error) {
    console.error('Error sending transport email:', error);
    return NextResponse.json({ success: false, error: 'Failed to send message.' }, { status: 500 });
  }

  try {
    const customerHtml = `
      <div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7">
        <p>Dear ${esc(name)},</p>
        <p>Welcome to RNA Transport, and thank you for your booking request. Here is a summary of what you booked:</p>
        <p>
          <strong>Booking number :</strong> ${bookingNumber}<br/>
          <strong>Date :</strong> ${esc(displayDate)}<br/>
          <strong>Time :</strong> ${esc(time)}<br/>
          <strong>Route :</strong> ${esc(route.label)}<br/>
          <strong>Car Type :</strong> ${esc(car.name)} (${car.seats} seats)<br/>
          <strong>Fare :</strong> ${fare} SR<br/>
          <strong>Payment :</strong> ${esc(paymentTerms)}<br/>
          <strong>Flight No :</strong> ${esc(str('flightNo') || 'N/A')}<br/>
          <strong>Notes :</strong> ${esc(str('message') || 'None')}
        </p>
        <p>Our team will contact you shortly to confirm your booking.</p>
        <hr/>
        <p style="font-size:12px;color:#666">
          This is an automated, system-generated email. Please do not reply to this message.
        </p>
        <p>Kind regards,<br/>RNA Transport</p>
      </div>
    `;
    await transporter.sendMail({
      from: `"RNA Transport" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Your RNA Transport booking #${bookingNumber}`,
      html: customerHtml,
    });
  } catch (error) {
    console.error('Error sending customer confirmation email:', error);
  }

  return NextResponse.json({ success: true, bookingNumber });
}

