// Main.js
import React, { useReducer } from "react";
import BookingForm from "./components/BookingForm";

// Step 1: Function to create initial available times
function initializeTimes() {
  return ["17:00", "18:00", "19:00", "20:00", "21:00"];
}

// Step 2: Function to update times (for now returns same times)
function updateTimes(state, action) {
  // In real apps, this could filter based on the date
  // Example: action.date could be used here
  return initializeTimes();
}

function Main() {
  // Step 3: useReducer hook to manage availableTimes
  const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

  return (
    <main style={{ padding: "20px" }}>
      <h2>Book a Table</h2>
      {/* Pass both state and dispatch to BookingForm */}
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </main>
  );
}

export default Main;

{/*  We did something like this:
useState keeps track of one piece of data — like a box.
setAvailableTimes() just replaces the value in that box.
So when you want to change it, you say: setAvailableTimes(["18:00", "19:00"]); 
That’s it, just replace the old list with a new one.
Good for simple situations (like just storing one small value or list).

2nd Appproach:
const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

You don’t directly change the value (like with setAvailableTimes).
Instead, you call a “dispatch” function with an action: dispatch({ type: "UPDATE_TIMES", date: "2025-11-10" });
Easily add more actions (UPDATE, RESET, CLEAR, etc.)
Handle more logic in one clean place (the reducer)
Share the same state with many components (by lifting it up)

*/}