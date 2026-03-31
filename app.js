require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const messagesRouter = require('./src/routes/messages');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// mount messages routes
app.use('/messages', messagesRouter);

const PORT = process.env.PORT || 3002;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/messages';

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => { 
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message || err);
    // still start server for local testing without DB
    app.listen(PORT, () => console.log(`Server (no DB) listening on port ${PORT}`));
  });

module.exports = app;
