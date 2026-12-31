const Booking = require("../models/Booking");
const Event = require("../models/Event");

// GET all bookings
const allBookings = async (req, res) => {
  try {
    let requestQuery = {};

    if (req.user.role !== "admin") {
      requestQuery = { user: req.user._id };
    }

    const bookings = await Booking.find(requestQuery)
      .populate({
        path: "event",
        populate: { path: "venue" },
      })
      .populate("user", "name email");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET one booking
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate({
        path: "event",
        populate: { path: "venue" },
      })
      .populate("user", "name email");

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (req.user.role !== "admin" && !booking.user.equals(req.user._id)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE booking
const createBooking = async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const newBooking = new Booking({
      event: req.body.event,
      user: req.user._id,
      tickets: req.body.tickets,
    });

    await newBooking.save();

    res.status(201).json(newBooking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// UPDATE booking
const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (!booking.user.equals(req.user._id)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    booking.tickets = req.body.tickets;
    await booking.save();

    res.status(200).json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE booking
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (req.user.role !== "admin" && !booking.user.equals(req.user._id)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    await booking.deleteOne();

    res.status(200).json({
      message: "Booking deleted successfully",
      booking: booking,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  allBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
};
