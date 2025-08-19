import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Candidate from './models/Candidate.js';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mini_ats';

const roles = ['Frontend Developer','Backend Developer','DevOps Engineer','QA Engineer','Product Manager'];
const statuses = ['Applied','Interview','Offer','Rejected'];

function randomItem(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

async function run(){
  await mongoose.connect(MONGO_URI);
  await Candidate.deleteMany({});
  const docs = Array.from({length: 24}).map((_,i)=> ({
    name: `Candidate ${i+1}`,
    role: randomItem(roles),
    yearsOfExperience: Math.floor(Math.random()*8)+1,
    status: randomItem(statuses),
    resumeUrl: ''
  }));
  await Candidate.insertMany(docs);
  console.log('Seeded', docs.length, 'candidates');
  await mongoose.disconnect();
}
run().catch(err=>{ console.error(err); process.exit(1); });
