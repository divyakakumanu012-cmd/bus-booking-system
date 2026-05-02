import React, { useState } from "react";
import axios from "axios";

function BookingForm() {
  const [name, setName] = useState("");
  const [busId, setBusId] = useState("");
  const [seats, setSeats] = useState("");

  const bookTicket = () => {
    if (!name || !busId || !seats) {
      alert("Please fill all fields");
      return;
    }

    axios.post("http://localhost:5000/bookings", {
      passengerName: name,
      busId: busId,
      seatsBooked: seats
    })
    .then(() => {
      alert("✅ Booking Successful");
      setName("");
      setBusId("");
      setSeats("");
    })
    .catch(err => {
      console.log(err);
      alert("❌ Booking Failed");
    });
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Book Ticket</h2>

      <input
        placeholder="Enter Name"
        value={name}
        onChange={e => setName(e.target.value)}
      /><br/><br/>

      <input
        placeholder="Enter Bus ID"
        value={busId}
        onChange={e => setBusId(e.target.value)}
      /><br/><br/>

      <input
        placeholder="Enter Seats"
        value={seats}
        onChange={e => setSeats(e.target.value)}
      /><br/><br/>

      <button onClick={bookTicket}>Book Ticket</button>
    </div>
  );
}

export default BookingForm;