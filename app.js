require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cron = require('node-cron');
const nodemailer = require('nodemailer');
const expressLayouts = require('express-ejs-layouts');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Email Reminder App',
    currentPage: 'home',
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About - Email Reminder App',
    currentPage: 'about',
  });
});

app.get('/reminders', async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ scheduledTime: 1 });
    res.render('reminders', {
      reminders,
      title: 'My Reminders',
      currentPage: 'reminders',
    });
  } catch (error) {
    res.redirect('/?error=true');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
