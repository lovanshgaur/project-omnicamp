const express = require("express");
const router = express.Router();
const { getUsers, postUsers } = require("../controllers/userControllers.js");

router.get("/", getUsers);
router.post("/", postUsers);

module.exports = router;
