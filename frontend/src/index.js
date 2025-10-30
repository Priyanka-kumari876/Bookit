const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const app = express();
const PORT = 3001;
const MONGO_URL = 'mongodb://localhost:27017';
const DB_NAME = 'bookingdb';

// Setup Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // ensure uploads/ directory exists
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage: storage });

app.use(cors());
app.use(express.json());

// Serve static files from uploads folder so images can be accessed
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

let db;
MongoClient.connect(MONGO_URL, { useUnifiedTopology: true }).then(client => {
  db = client.db(DB_NAME);
  app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
});

// Get all experiences
app.get('/api/experiences', async (req, res) => {
  const experiences = await db.collection('experiences').find().toArray();
  res.json(experiences);
});

// Get single experience details
app.get('/api/experiences/:id', async (req, res) => {
  const exp = await db.collection('experiences').findOne({ _id: new ObjectId(req.params.id) });
  if (!exp) return res.status(404).json({ error: 'Not found' });
  res.json(exp);
});

// Add a new experience. Use multer middleware to handle file upload.
app.post('/api/experiences', upload.single('image'), async (req, res) => {
  const { title, description, slots } = req.body;

  if (!title || !description || !slots) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  let imagePath = null;
  if (req.file) {
    imagePath = `/uploads/${req.file.filename}`;
  } else {
    return res.status(400).json({ error: 'Image file is required' });
  }

  const parsedSlots = JSON.parse(slots);

  await db.collection('experiences').insertOne({
    title,
    description,
    image: imagePath,
    slots: parsedSlots,
  });

  res.json({ message: 'Experience added with image' });
});

// Book a slot
app.post('/api/bookings', async (req, res) => {
  const { experienceId, slotId, name, email } = req.body;
  const bookingExists = await db.collection('bookings').findOne({ slotId });
  if (bookingExists) {
    return res.json({ success: false, message: 'Slot already booked.' });
  }
  await db.collection('bookings').insertOne({ experienceId, slotId, name, email, date: new Date() });
  res.json({ success: true, message: 'Booking confirmed!' });
});

// Validate promo code
app.post('/api/promo/validate', (req, res) => {
  const { promo } = req.body;
  const validCodes = ['SAVE10', 'FLAT100'];
  res.json({ valid: validCodes.includes(promo) });
});
