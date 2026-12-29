const Venue = require("../models/Venue");

// GET: Get all venues
exports.allVenues = async (req, res) => {
  try {
    const venues = await Venue.find();
    res.json(venues);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET: Get one venue by ID
exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }
    res.json(venue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// POST: Create a new venue
exports.createVenue = async (req, res) => {
  try {
    const venue = new Venue(req.body);
    const savedVenue = await venue.save();
    res.status(201).json(savedVenue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT: Update a venue
exports.updateVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }

    res.json(venue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE: Delete a venue
exports.deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndDelete(req.params.id);

    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }

    res.json({
      message: "Venue deleted successfully",
      venue: venue,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
