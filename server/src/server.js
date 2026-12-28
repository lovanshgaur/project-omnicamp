const express = require("express");
const path = require("path");
const app = express();

const PORT = 1603;
const assetsPath = path.join(__dirname, "../../assets");
app.use("/assets", express.static(assetsPath));
app.use(express.json()); // use json data in app

// const reqTime = function (req, res, next) {
//   req.requestTime = Date.now();
//   next();
// };
// app.use(reqTime);

app.get("/", (req, res) => {
  let responseText = "OmniCamp TrailHead Starts Here!!";
  res.send(responseText);
});
app.post("/", (req, res) => {
  let body = req.body;

  res.status(200).json({ message: "Data Received", body });
});
app.listen(PORT, () => {
  console.log(`OmniCamp TrailHead init at: ${PORT}`);
});
