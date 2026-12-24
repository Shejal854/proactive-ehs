import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 150 },
  company: { type: String, required: true, maxlength: 150 },
  email: { type: String, required: true, maxlength: 150, match: /^\S+@\S+\.\S+$/ },
  phone: { type: String, required: true, match: /^[+\d\s()-]{8,20}$/ },
  service: { type: String, required: true, maxlength: 60 },
  location: { type: String, required: true, maxlength: 150 },
  message: { type: String, required: true, maxlength: 2000 }
}, { timestamps: true });

export default mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
