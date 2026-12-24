import { useState } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import { services } from '../data/services.js';

const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export default function ContactPage() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setStatus('');

    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      if (!response.ok) throw new Error('Enquiry request failed');
      form.reset();
      setStatus('Enquiry sent. We will contact you soon.');
    } catch {
      setStatus('Enquiry not sent. Please call +91 97173 79358.');
    } finally {
      setBusy(false);
    }
  }

  const field = (name, label, type = 'text') => (
    <label key={name}>{label}<input name={name} type={type} required maxLength="150" /></label>
  );

  return (
    <>
      <PageBanner title="Let's Discuss Your Requirements">
        <p>Whether you need an environmental service partner, industrial safety support, fire protection maintenance or industrial supplies, our team is ready to understand your requirements.</p>
      </PageBanner>
      <section className="contact-panel grid">
        <div>
          <h2>Proactive EHS Solutions</h2>
          <h3>Vikash Kumar</h3><p>Chief Consultant</p>
          <p><a href="tel:+919717379358">+91 97173 79358</a></p>
          <h3>Mahesh Prasad</h3>
          <p>Proprietor</p>
          <p><a href="tel:+917355657948">+91 73556 57948</a></p>
          <h3>Registered Office</h3>
          <p>Flat-A85, Sai Park Apartment, Sec-87, Faridabad, Haryana - 122505.</p>
        </div>
        <form onSubmit={send}>
          <h2>Request a Service Consultation</h2>
          {field('name', 'Full name')}
          {field('company', 'Company name')}
          {field('email', 'Work email', 'email')}
          {field('phone', 'Phone number', 'tel')}
          <label>
            Required service
            <select name="service" required>
              {services.map(service => <option key={service.slug}>{service.name}</option>)}
            </select>
          </label>
          {field('location', 'Project location')}
          <label>Description of requirement<textarea name="message" rows="4" required maxLength="2000" /></label>
          <button disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
          <p role="status">{status}</p>
        </form>
      </section>
    </>
  );
}
