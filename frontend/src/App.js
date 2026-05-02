import React from "react";
import BusList from "./components/BusList";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🚌 Bus Ticket Booking System</h1>
      <BusList />
      <BookingForm />
    </div>
  );
}

export default App;