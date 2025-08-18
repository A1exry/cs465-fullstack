// app_api/routes/index.js
const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// /api/trips  -> list all, create new
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(tripsController.tripsAddTrip);

// /api/trips/:tripCode  -> get one, update, delete
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(tripsController.tripsUpdateTrip)
  .delete(tripsController.tripsDeleteTrip); // optional but handy

module.exports = router;