
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { createInterface } from 'readline/promises';

import { connectDB } from './config/db.js';
import User from './models/User.js';

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
});

const createAdmin = async () => {
    try {
        const fullName = await rl.question('Enter admin name: ');
        const email = (await rl.question('Enter admin email: '))
            .trim()
            .toLowerCase();
        const password = await rl.question('Enter admin password: ');

        if (!fullName.trim() || !email || password.length < 6) {
            console.log('Please enter valid details. Password must be at least 6 characters.');
            return;
        }

        await connectDB();

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log('This email already exists. Please use another email.');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await User.create({
            fullName: fullName.trim(),
            email,
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin account created successfully!');
        console.log('Admin email:', admin.email);

    } catch (error) {
        console.error('Error creating admin:', error.message);
    } finally {
        rl.close();
        await mongoose.disconnect();
    }
};

createAdmin();
