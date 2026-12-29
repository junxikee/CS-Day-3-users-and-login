const express = require("express");
const router = express.Router();

const userController = require("../controllers/user_controller");
const auth = require("../middlewares/auth");

// REGISTER
router.post("/register", userController.register);

// LOGIN
router.post("/login", userController.login);

// GET logged-in user
router.get("/me", auth, userController.me);

module.exports = router;
