require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => console.log(err));

// Routes
const contactRoute = require("./routes/contact");
app.use("/api/contact", contactRoute);

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});