const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const usersRoute = require("./routes/users");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/users", usersRoute);

app.listen(8081, () => {
  console.log("Server running on port 8081");
});
