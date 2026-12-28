const express = require("express");
const router = express.Router();
const { getUsers, postUsers } = require("../controllers/userControllers.js");
const { authUser } = require("../middlewares/authUser.js");

router.get("/", authUser, getUsers);
router.post("/", postUsers);

module.exports = router;
