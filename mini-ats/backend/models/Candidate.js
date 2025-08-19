import mongoose from 'mongoose';

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  yearsOfExperience: { type: Number, default: 0 },
  status: { type: String, enum: ['Applied','Interview','Offer','Rejected'], default: 'Applied', index: true },
  resumeUrl: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Candidate', CandidateSchema);
