const authUser = (req, res, next) => {
  isAuth = true;
  if (!isAuth) {
    return res.status(403).json({ Error: "Not Authorized" });
  }
  next(); // go to controller if authorized
};

module.exports = { authUser };
