require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const experiencesRouter = require('./routes/experiences');
const bookingsRouter = require('./routes/bookings');
const promoRouter = require('./routes/promo');

const Experience = require('./models/Experience');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/experiences', experiencesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/promo', promoRouter);

// Default MongoDB URI (from your message). You can override with MONGODB_URI in .env
const DEFAULT_URI = 'mongodb+srv://prince:%23prince%40123@cluster0.cv3ur.mongodb.net/bookit';
const MONGODB_URI = process.env.MONGODB_URI || DEFAULT_URI;

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');

    // Insert dummy data if experiences collection is empty
    const count = await Experience.countDocuments();
    if (count === 0) {
      const seed = [
        {
          title: 'Trek to Triund',
          description: 'A beautiful 1-day trek offering panoramic mountain views and a beginner-friendly trail.',
          location: 'Triund, Himachal Pradesh',
          price: 1200,
          duration: '1 Day',
          images: ['https://images.unsplash.com/photo-1566924122749-9e01c099ba46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'],
          rating: 4.8,
          slots: [
            { date: '2025-11-01', time: '07:00', capacity: 12 },
            { date: '2025-11-08', time: '07:00', capacity: 8 }
          ]
        },
        {
          title: 'Jaipur Heritage Walk',
          description: 'Guided walk through Jaipur\'s historic lanes, forts, and palaces. Includes local snacks.',
          location: 'Jaipur, Rajasthan',
          price: 900,
          duration: '3 Hours',
          images: ['https://unsplash.com/photos/brown-and-white-concrete-building-under-blue-sky-during-daytime-LryRCA2C5_8'],
          rating: 4.6,
          slots: [
            { date: '2025-11-03', time: '10:00', capacity: 20 },
            { date: '2025-11-10', time: '10:00', capacity: 15 }
          ]
        },
        {
          title: 'Goa Sunset Cruise',
          description: 'Relaxing evening cruise with music and snacks — perfect for couples and friends.',
          location: 'Goa',
          price: 1500,
          duration: '3 Hours',
          images: ['https://unsplash.com/photos/sunset-under-beach-JE01L3hB0GQ'],
          rating: 4.7,
          slots: [
            { date: '2025-11-05', time: '17:30', capacity: 25 },
            { date: '2025-11-12', time: '17:30', capacity: 25 }
          ]
        }
      ];
      await Experience.insertMany(seed);
      console.log('Inserted seed experiences.');
    } else {
      console.log(`Found ${count} experience(s) in DB.`);
    }

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Startup error:', err);
    process.exit(1);
  }
}

start();