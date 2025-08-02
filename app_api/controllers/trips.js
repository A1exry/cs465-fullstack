const mongoose = require('mongoose');
require('../models/travlr');
const Model = mongoose.model('trips');

// List all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Model.find({});
    if (!trips.length) {
      return res.status(404).json({ message: 'No trips found' });
    }
    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error fetching trips:', err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Return a single trip by tripCode
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Model.find({ code: req.params.tripCode });
    if (!trip.length) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(trip);
  } catch (err) {
    console.error('Error fetching trip by code:', err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};