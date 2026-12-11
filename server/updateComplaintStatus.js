
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Complaint from './models/Complaint.js';

const updateComplaintStatus = async () => {
    try {
        await connectDB();

        const result = await Complaint.updateMany(
            { status: 'New' },
            { $set: { status: 'Pending' } }
        );

        console.log('Complaints matched:', result.matchedCount);
        console.log('Complaints updated:', result.modifiedCount);

    } catch (error) {
        console.error('Update Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

updateComplaintStatus();
