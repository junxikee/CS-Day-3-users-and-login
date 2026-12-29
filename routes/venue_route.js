const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const admin = require("../middlewares/admin");

const venueController = require("../controllers/venue_controller");

router.get("/", venueController.allVenue);

router.get("/:id", venueController.getVenueById);

router.post("/", auth, admin, venueController.createVenue);

router.put("/:id", auth, admin, venueController.updateVenue);

router.delete("/:id", auth, admin, venueController.deleteVenue);

module.exports = router;
