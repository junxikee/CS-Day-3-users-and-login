const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/booking_controller");
const auth = require("../middlewares/auth");

// GET all bookings
router.get("/", auth, bookingController.allBookings);

// GET one booking
router.get("/:id", auth, bookingController.getBookingById);

// CREATE booking
router.post("/", auth, bookingController.createBooking);

// UPDATE booking
router.put("/:id", auth, bookingController.updateBooking);

// DELETE booking
router.delete("/:id", auth, bookingController.deleteBooking);

module.exports = router;
