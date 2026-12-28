const User = require("../models/User.js");

const getUsers = (req, res) => {
  res.json({ users: ["Lovansh", "Lavi", "Lovesh"] });
};
const postUsers = async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
module.exports = { getUsers, postUsers };
