const express = require('express');
const router = express.Router();


const { ingestBikePoints } = require('../services/tfl');

router.post('/', async (req, res) => {
  await ingestBikePoints();
  res.json({ message: 'TfL data ingestion started' });
});

module.exports = router;
