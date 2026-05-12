import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import User from '../models/User.js';
import Service from '../models/Service.js';

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/xeroxcentre';

const servicesSeed = [
  {
    name: 'Document Printing (B/W)',
    description: 'Black and white document printing, standard quality.',
    category: 'printing',
    type: 'service',
    price: 2,
    unit: 'per page',
    isAvailable: true,
    options: { color: false, sides: 'single' }
  },
  {
    name: 'Document Printing (Color)',
    description: 'High quality color document printing.',
    category: 'printing',
    type: 'service',
    price: 8,
    unit: 'per page',
    isAvailable: true,
    options: { color: true, sides: 'single' }
  },
  {
    name: 'Spiral Binding',
    description: 'Standard A4 spiral binding service.',
    category: 'binding',
    type: 'service',
    price: 60,
    unit: 'per job',
    isAvailable: true
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Seed services
    for (const svc of servicesSeed) {
      const existing = await Service.findOne({ name: svc.name });
      if (existing) {
        await Service.updateOne({ _id: existing._id }, svc);
        console.log(`🔁 Updated service: ${svc.name}`);
      } else {
        await Service.create(svc);
        console.log(`✅ Created service: ${svc.name}`);
      }
    }

    // Seed default admin user
    const adminEmail = 'jitraj.zala@somaiya.edu';
    let admin = await User.findOne({ email: adminEmail }).select('+password');
    if (!admin) {
      admin = await User.create({
        name: 'Jitraj',
        email: adminEmail,
        password: 'jitraj',
        phone: '',
        role: 'admin',
        isActive: true
      });
      console.log('✅ Created default admin user (email: jitraj.zala@somaiya.edu, password: jitraj)');
    } else {
      admin.role = 'admin';
      admin.isActive = true;
      admin.password = 'jitraj';
      await admin.save();
      console.log('🔁 Ensured default admin user exists with admin role.');
    }

    console.log('🌱 Seeding complete.');
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

seed();


