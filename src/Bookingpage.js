import React from "react";
import BookingForm from "./BookingForm";

function BookingPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Reserve a Table </h1>
      <p>Please fill out the form below to book your table.</p>
      <BookingForm />
    </div>
  );
}

export default BookingPage;