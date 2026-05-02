import React, { useEffect, useState } from "react";
import axios from "axios";

function BusList() {
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/buses")
      .then(res => setBuses(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Available Buses</h2>

      {buses.length === 0 ? (
        <p>No buses available</p>
      ) : (
        buses.map(bus => (
          <div key={bus._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <p><b>{bus.name}</b></p>
            <p>{bus.from} → {bus.to}</p>
            <p>Seats: {bus.seats}</p>
            <p><small>ID: {bus._id}</small></p>
          </div>
        ))
      )}
    </div>
  );
}

export default BusList;