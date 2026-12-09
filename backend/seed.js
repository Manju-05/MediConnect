import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

import doctorModel from './models/doctorModel.js';
import userModel from './models/userModel.js';
import appointmentModel from './models/appointmentModel.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawDoctors = [
  {
    name: 'Dr. Richard James',
    email: 'doctor@mediconnect.com',
    imageFile: 'doc1.png',
    speciality: 'General physician',
    degree: 'MBBS, MD',
    experience: '4 Years',
    about: 'Dr. Richard James is committed to providing comprehensive preventive medical care, routine health exams, and personalized wellness plans.',
    fees: 50,
    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Emily Larson',
    email: 'emily@mediconnect.com',
    imageFile: 'doc2.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, MS (OB-GYN)',
    experience: '3 Years',
    about: 'Dr. Emily Larson specializes in women’s reproductive health, obstetrics, and compassionate maternal care.',
    fees: 60,
    address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Sarah Patel',
    email: 'sarah@mediconnect.com',
    imageFile: 'doc3.png',
    speciality: 'Dermatologist',
    degree: 'MBBS, DVD',
    experience: '1 Years',
    about: 'Dr. Sarah Patel focuses on clinical dermatology, skin rejuvenation, acne treatments, and pediatric skin conditions.',
    fees: 30,
    address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Christopher Lee',
    email: 'christopher@mediconnect.com',
    imageFile: 'doc4.png',
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH',
    experience: '2 Years',
    about: 'Dr. Christopher Lee provides pediatric consultations, child vaccinations, developmental monitoring, and adolescent care.',
    fees: 40,
    address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Jennifer Garcia',
    email: 'jennifer@mediconnect.com',
    imageFile: 'doc5.png',
    speciality: 'Neurologist',
    degree: 'MBBS, DM (Neurology)',
    experience: '4 Years',
    about: 'Dr. Jennifer Garcia has deep expertise in managing neurological disorders, migraines, neuropathies, and stroke rehabilitation.',
    fees: 75,
    address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Andrew Williams',
    email: 'andrew@mediconnect.com',
    imageFile: 'doc6.png',
    speciality: 'Neurologist',
    degree: 'MBBS, MD',
    experience: '5 Years',
    about: 'Dr. Andrew Williams is dedicated to diagnosis and neurotherapeutics with a holistic, patient-centered focus.',
    fees: 70,
    address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Christopher Davis',
    email: 'davis@mediconnect.com',
    imageFile: 'doc7.png',
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Christopher Davis offers primary care services, lifestyle medicine, and management of chronic diseases like diabetes and hypertension.',
    fees: 50,
    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Timothy White',
    email: 'timothy@mediconnect.com',
    imageFile: 'doc8.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '3 Years',
    about: 'Dr. Timothy White is passionate about prenatal screening, minimally invasive procedures, and comprehensive fertility guidance.',
    fees: 60,
    address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Ava Mitchell',
    email: 'ava@mediconnect.com',
    imageFile: 'doc9.png',
    speciality: 'Dermatologist',
    degree: 'MBBS, MD',
    experience: '4 Years',
    about: 'Dr. Ava Mitchell specializes in aesthetic and clinical dermatology, hair and scalp health, and allergy testing.',
    fees: 45,
    address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Jeffrey King',
    email: 'jeffrey@mediconnect.com',
    imageFile: 'doc10.png',
    speciality: 'Pediatricians',
    degree: 'MBBS, MD (Pediatrics)',
    experience: '6 Years',
    about: 'Dr. Jeffrey King delivers pediatric emergency care, neonatal health monitoring, and personalized nutritional guidance for infants.',
    fees: 55,
    address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Zoe Kelly',
    email: 'zoe@mediconnect.com',
    imageFile: 'doc11.png',
    speciality: 'Neurologist',
    degree: 'MBBS, MD',
    experience: '4 Years',
    about: 'Dr. Zoe Kelly treats epilepsy, movement disorders, cognitive disorders, and neuromuscular conditions with modern therapeutics.',
    fees: 80,
    address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Patrick Harris',
    email: 'patrick@mediconnect.com',
    imageFile: 'doc12.png',
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM (Gastro)',
    experience: '7 Years',
    about: 'Dr. Patrick Harris specializes in digestive disorders, endoscopy, liver wellness, and gut health optimization.',
    fees: 65,
    address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Chloe Evans',
    email: 'chloe@mediconnect.com',
    imageFile: 'doc13.png',
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '3 Years',
    about: 'Dr. Chloe Evans focuses on family medicine, preventive health screenings, and patient wellness education.',
    fees: 45,
    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Ryan Martinez',
    email: 'ryan@mediconnect.com',
    imageFile: 'doc14.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, MS',
    experience: '5 Years',
    about: 'Dr. Ryan Martinez delivers high-risk obstetric monitoring, gynecological wellness checks, and patient counseling.',
    fees: 70,
    address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    name: 'Dr. Amelia Hill',
    email: 'amelia@mediconnect.com',
    imageFile: 'doc15.png',
    speciality: 'Dermatologist',
    degree: 'MBBS',
    experience: '2 Years',
    about: 'Dr. Amelia Hill treats common skin conditions, eczema, pigmentation disorders, and provides skin health guidance.',
    fees: 35,
    address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  }
];

async function seedDatabase() {
  try {
    const mongoUri = `${process.env.MONGODB_URI}/mediconnect`;
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log('MongoDB Connected successfully.');

    // 1. Clear existing collections for a clean seed
    await doctorModel.deleteMany({});
    await userModel.deleteMany({});
    await appointmentModel.deleteMany({});
    console.log('Cleared existing collections (doctors, users, appointments).');

    // 2. Hash default passwords
    const doctorPasswordHash = await bcrypt.hash('doctor12345', 10);
    const userPasswordHash = await bcrypt.hash('password123', 10);

    // 3. Seed Doctors
    const assetsDir = path.resolve(__dirname, '../frontend/src/assets');
    const createdDoctors = [];

    for (const doc of rawDoctors) {
      let imageDataUri = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300';
      const imgPath = path.join(assetsDir, doc.imageFile);

      if (fs.existsSync(imgPath)) {
        const fileBuffer = fs.readFileSync(imgPath);
        const base64 = fileBuffer.toString('base64');
        imageDataUri = `data:image/png;base64,${base64}`;
      }

      const docDoc = await doctorModel.create({
        name: doc.name,
        email: doc.email,
        password: doctorPasswordHash,
        image: imageDataUri,
        speciality: doc.speciality,
        degree: doc.degree,
        experience: doc.experience,
        about: doc.about,
        available: true,
        fees: doc.fees,
        slots_booked: {},
        address: doc.address,
        date: Date.now()
      });

      createdDoctors.push(docDoc);
    }
    console.log(`Seeded ${createdDoctors.length} Doctors.`);

    // 4. Seed Patients / Users
    const usersData = [
      {
        name: 'Jane Patient',
        email: 'patient@mediconnect.com',
        phone: '+91 98765 43210',
        gender: 'Female',
        dob: '1996-05-14',
        address: { line1: 'Flat 402, Green Avenue', line2: 'Koramangala, Bengaluru' },
        password: userPasswordHash
      },
      {
        name: 'John Doe',
        email: 'john@mediconnect.com',
        phone: '+91 91234 56789',
        gender: 'Male',
        dob: '1992-08-22',
        address: { line1: 'Villa 12, Palm Meadows', line2: 'Whitefield, Bengaluru' },
        password: userPasswordHash
      },
      {
        name: 'Sarah Connor',
        email: 'sarah.c@mediconnect.com',
        phone: '+91 99887 76655',
        gender: 'Female',
        dob: '1989-11-03',
        address: { line1: '45 Lake View Residency', line2: 'Indiranagar, Bengaluru' },
        password: userPasswordHash
      }
    ];

    const createdUsers = [];
    for (const u of usersData) {
      const userDoc = await userModel.create(u);
      createdUsers.push(userDoc);
    }
    console.log(`Seeded ${createdUsers.length} Patients.`);

    // 5. Seed Appointments
    const appointmentsData = [
      {
        userId: createdUsers[0]._id.toString(),
        docId: createdDoctors[0]._id.toString(),
        slotDate: '15_10_2026',
        slotTime: '10:00 am',
        userData: createdUsers[0],
        docData: createdDoctors[0],
        amount: createdDoctors[0].fees,
        date: Date.now() - 86400000,
        cancelled: false,
        payment: true,
        isCompleted: false
      },
      {
        userId: createdUsers[1]._id.toString(),
        docId: createdDoctors[0]._id.toString(),
        slotDate: '14_10_2026',
        slotTime: '11:30 am',
        userData: createdUsers[1],
        docData: createdDoctors[0],
        amount: createdDoctors[0].fees,
        date: Date.now() - 172800000,
        cancelled: false,
        payment: true,
        isCompleted: true
      },
      {
        userId: createdUsers[2]._id.toString(),
        docId: createdDoctors[1]._id.toString(),
        slotDate: '16_10_2026',
        slotTime: '02:00 pm',
        userData: createdUsers[2],
        docData: createdDoctors[1],
        amount: createdDoctors[1].fees,
        date: Date.now() - 43200000,
        cancelled: false,
        payment: false,
        isCompleted: false
      },
      {
        userId: createdUsers[0]._id.toString(),
        docId: createdDoctors[2]._id.toString(),
        slotDate: '17_10_2026',
        slotTime: '04:00 pm',
        userData: createdUsers[0],
        docData: createdDoctors[2],
        amount: createdDoctors[2].fees,
        date: Date.now(),
        cancelled: false,
        payment: true,
        isCompleted: false
      }
    ];

    for (const appt of appointmentsData) {
      await appointmentModel.create(appt);
    }
    console.log(`Seeded ${appointmentsData.length} Appointments.`);

    console.log('\n========================================');
    console.log(' DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('========================================');
    console.log('Admin Login:    admin@mediconnect.com / admin12345');
    console.log('Doctor Login:   doctor@mediconnect.com / doctor12345 (or any doctor email)');
    console.log('Patient Login:  patient@mediconnect.com / password123');
    console.log('========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Database seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
