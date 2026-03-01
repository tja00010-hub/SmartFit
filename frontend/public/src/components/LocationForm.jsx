// ------------------------------------------------------------
// Code: LocationForm Component
// ------------------------------------------------------------
// This component provides a search form for users to enter
// a city or ZIP code to search for weather information.
//
// It allows users to type in a city name or ZIP code and submit
// the form. When the form is submitted, it triggers the `onSearch`
// callback with the entered city or ZIP code.
//
// It runs when:
// - The user types a city name or ZIP code in the input field.
// - The user submits the form.
//
// It outputs:
// 1. A form with an input field and a submit button.
// 2. The input value (city or ZIP code) is passed to the `onSearch`
//    callback when the form is submitted (if the input is not empty).
// ------------------------------------------------------------

import { useState } from "react";

// ------------------------------------------------------------
// Component: LocationForm
// ------------------------------------------------------------
// This component renders a search bar where users can input a
// city name or ZIP code. When the user submits the form, it
// triggers the `onSearch` function passed in as a prop.
//
// It runs when:
// - The user types in the input field.
// - The form is submitted.
//
// It outputs:
// 1. A form with an input field where the user can enter a city or ZIP code.
// 2. A button to submit the form and initiate the search.
// ------------------------------------------------------------
export default function LocationForm({ onSearch }) {
  // State hook to manage the input value for the city or ZIP code.
  const [city, setCity] = useState(""); // Initial state is an empty string.

  // ------------------------------------------------------------
  // Function: handleSubmit
  // ------------------------------------------------------------
  // This function is called when the form is submitted. It prevents
  // the default form submission behavior and checks if the input
  // is not empty. If the input is not empty, it calls the `onSearch`
  // function with the trimmed value of the city (or ZIP code).
  //
  // It runs when:
  // - The user clicks the "Search" button or presses "Enter".
  //
  // It outputs:
  // - Calls `onSearch` with the trimmed city value if it's not empty.
  // ------------------------------------------------------------
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission behavior.
    if (!city.trim()) return; // Don't submit if the city is empty or only whitespace.
    onSearch(city.trim()); // Call the onSearch function passed in as a prop.
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      {/* Input field for entering city or ZIP code */}
      <input
        placeholder="Enter city or ZIP code..."
        value={city} // Controlled input: value is bound to the city state.
        onChange={(e) => setCity(e.target.value)} // Update city state when input changes.
      />
      {/* Submit button to initiate the search */}
      <button type="submit">Search</button>
    </form>
  );
}


