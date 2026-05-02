const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  passengerName: String,
  busId: String,
  seatsBooked: Number,
});

module.exports = mongoose.model("Booking", BookingSchema);