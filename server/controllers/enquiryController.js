import Enquiry from '../models/Enquiry.js';
import { notifyNewEnquiry } from '../services/enquiryEmailService.js';

export async function createEnquiry(req, res, next) {
  try {
    const fields = ['name', 'company', 'email', 'phone', 'service', 'location', 'message'];
    const body = req.body || {};
    const data = Object.fromEntries(fields.map(field => [field, body[field]]));
    await Enquiry.create(data);
    void notifyNewEnquiry(data);
    res.status(201).json({ ok: true });
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400).json({ error: 'Check the form fields.' });
      return;
    }
    next(error);
  }
}

export async function listEnquiries(req, res, next) {
  try {
    const enquiries = await Enquiry.find().sort('-createdAt').limit(200);
    res.json(enquiries);
  } catch (error) {
    next(error);
  }
}
