const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory storage (for development)
let trips = [];
let nextId = 1;

// Load trips from file if it exists
const dataFile = path.join(__dirname, 'data.json');
try {
  if (fs.existsSync(dataFile)) {
    const data = fs.readFileSync(dataFile, 'utf8');
    trips = JSON.parse(data);
    nextId = Math.max(...trips.map(t => t.id), 0) + 1;
  }
} catch (error) {
  console.log('Error loading data:', error);
}

// Save trips to file
const saveData = () => {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(trips, null, 2));
  } catch (error) {
    console.log('Error saving data:', error);
  }
};

// Routes
app.get('/api/trips', (req, res) => {
  res.json(trips);
});

app.post('/api/trips', (req, res) => {
  const trip = {
    id: nextId++,
    destination: req.body.destination,
    country: req.body.country,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
    notes: req.body.notes
  };
  trips.push(trip);
  saveData();
  res.json(trip);
});

app.delete('/api/trips/:id', (req, res) => {
  const id = parseInt(req.params.id);
  trips = trips.filter(trip => trip.id !== id);
  saveData();
  res.json({ message: 'Trip deleted' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
