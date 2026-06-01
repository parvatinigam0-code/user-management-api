const express = require("express");
const mongoose = require("mongoose");
const basicAuth = require("basic-auth");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  const user = basicAuth(req);

  if (
    !user ||
    user.name !== process.env.AUTH_USER ||
    user.pass !== process.env.AUTH_PASS
  ) {
    res.set("WWW-Authenticate", 'Basic realm="Authorization Required"');
    return res.status(401).send("Authentication Required");
  }

  next();
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/users", require("./routes/userRoutes"));

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});