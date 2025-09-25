const Property = require('../models/Property');

// Search properties by location and title using aggregation
exports.searchProperties = async (req, res) => {
  // console.log('Property search endpoint hit');
  try {
    const { location, title } = req.query;
    // console.log('Search request:', req.query);
    const orMatch = [];
    if (location) {
      orMatch.push({ location: { $regex: location, $options: 'i' } });
    }
    if (title) {
      orMatch.push({ title: { $regex: title, $options: 'i' } });
    }
    // console.log('Aggregation $or match:', orMatch);
    if (!location && !title) {
      return res.status(400).json({ message: 'At least one search parameter (location or title) is required' });
    }
    // Pagination
    let properties;
    if (req.query.limit) {
      const limit = parseInt(req.query.limit);
      const page = parseInt(req.query.page) || 1;
      const skip = (page - 1) * limit;
      properties = await Property.aggregate([
        { $match: orMatch.length ? { $or: orMatch } : {} },
        { $skip: skip },
        { $limit: limit }
      ]);
    } else {
      properties = await Property.aggregate([
        { $match: orMatch.length ? { $or: orMatch } : {} }
      ]);
    }
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
