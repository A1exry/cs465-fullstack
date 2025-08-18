// app_api/controllers/trips.js
const mongoose = require('mongoose');
require('../models/travlr');                // registers the schema
const Model = mongoose.model('trips');      // model name defined in travlr.js

// GET: /api/trips - List all trips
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

// GET: /api/trips/:tripCode - Return a single trip by code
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

// POST: /api/trips - Add a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const doc = await Model.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start ? new Date(req.body.start) : undefined,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });
    return res.status(201).json(doc);
  } catch (err) {
    console.error('Error adding trip:', err);
    return res.status(400).json({ message: 'Bad request', error: err.message });
  }
};

// PUT: /api/trips/:tripCode - Update an existing trip by code
const tripsUpdateTrip = async (req, res) => {
  try {
    const updated = await Model
      .findOneAndUpdate(
        { code: req.params.tripCode },
        {
          code: req.body.code,
          name: req.body.name,
          length: req.body.length,
          start: req.body.start ? new Date(req.body.start) : undefined,
          resort: req.body.resort,
          perPerson: req.body.perPerson,
          image: req.body.image,
          description: req.body.description
        },
        { new: true } // return updated document
      )
      .exec();

    if (!updated) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(updated);
  } catch (err) {
    console.error('Error updating trip:', err);
    return res.status(400).json({ message: 'Bad request', error: err.message });
  }
};

// DELETE: /api/trips/:tripCode - Remove a trip by code (optional)
const tripsDeleteTrip = async (req, res) => {
  try {
    const result = await Model.findOneAndDelete({ code: req.params.tripCode }).exec();
    if (!result) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(204).send();
  } catch (err) {
    console.error('Error deleting trip:', err);
    return res.status(400).json({ message: 'Bad request', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};