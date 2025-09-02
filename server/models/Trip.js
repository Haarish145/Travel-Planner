const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    destination: String,
    startDate: String,
    endDate: String,
    notes: String
});

module.exports = mongoose.model('Trip', tripSchema);
