const mongoose = require("mongoose");

const BusSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String,
  seats: Number,
});

module.exports = mongoose.model("Bus", BusSchema);