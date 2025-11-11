import React, { useState } from "react";

function BookingForm() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");
  const [availableTimes] = useState([
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
  ]);

  function handleSubmit(event) {
    event.preventDefault();
    alert(
      `Reservation Details:
      Date: ${date}
      Time: ${time}
      Guests: ${guests}
      Occasion: ${occasion}`
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        maxWidth: "250px",
        gap: "15px",
        marginTop: "20px",
      }}
    >
      {/* Date */}
      <label htmlFor="res-date">Choose date:</label>
      <input
        type="date"
        id="res-date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      {/* Time */}
      <label htmlFor="res-time">Choose time:</label>
      <select
        id="res-time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        required
      >
        <option value="">Select time</option>
        {availableTimes.map((t, index) => (
          <option key={index} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* Guests */}
      <label htmlFor="guests">Number of guests:</label>
      <input
        type="number"
        id="guests"
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        required
      />

      {/* Occasion */}
      <label htmlFor="occasion">Occasion:</label>
      <select
        id="occasion"
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
      >
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      {/* Submit */}
      <button
        type="submit"
        style={{
          backgroundColor: "#f4ce14",
          padding: "8px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Submit Reservation
      </button>
    </form>
  );
}

export default BookingForm;