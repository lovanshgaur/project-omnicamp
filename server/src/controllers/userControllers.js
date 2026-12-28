const getUsers = (req, res) => {
  res.json({ users: ["Lovansh", "Lavi", "Piyu"] });
};
const postUsers = (req, res) => {
  res.json({ Received: req.body });
};
module.exports = { getUsers, postUsers };
