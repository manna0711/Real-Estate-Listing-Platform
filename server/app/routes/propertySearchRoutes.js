const express = require('express');
const router = express.Router();
const { searchProperties } = require('../controllers/PropertySearchController');

// GET /api/properties/search?location=CityName&title=Title
router.get('/search', searchProperties);

module.exports = router;
