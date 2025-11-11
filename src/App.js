import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import BookingPage from "./Bookingpage";
import BookingPage2 from "./Bookingpage2";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", backgroundColor: "#f5f5f5" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/booking" style={{ marginRight: "10px" }}>Book a Table</Link>
        <Link to="/booking2">Book a Table 2</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Welcome to Little Lemon</h1>} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/booking2" element={<BookingPage2 />} />
      </Routes>
    </Router>
  );
}

export default App;