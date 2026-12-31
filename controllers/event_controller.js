const Event = require("../models/Event");

// GET all events

const allEvents = async (req, res) => {
  try {
    const { category, venue, from, to } = req.query;

    const requestQuery = {};

    if (category !== undefined) {
      requestQuery.category = category;
    }

    if (venue !== undefined) {
      requestQuery.venue = venue;
    }

    if (from !== undefined || to !== undefined) {
      requestQuery.date = {};

      if (from !== undefined) {
        requestQuery.date.$gte = from;
      }

      if (to !== undefined) {
        requestQuery.date.$lte = to;
      }
    }

    const events = await Event.find(requestQuery).populate("venue");

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET one event
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("venue");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE event
const createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE event
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({
      message: "Event deleted successfully",
      event: event,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  allEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
