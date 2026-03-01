// ------------------------------------------------------------
// Code: OutfitResult Component
// ------------------------------------------------------------
// This React component displays weather information based on the
// provided data and suggests an outfit suitable for the given 
// weather conditions.
//
// It runs when:
// - The component receives the `data` prop containing the city,
//   state, country, temperature, weather condition, and suggested outfit.
//
// It outputs:
// 1. City, state (abbreviated), and country (abbreviated) in a title format.
// 2. Temperature (rounded to the nearest integer) and the weather condition.
// 3. Suggested outfit based on weather conditions.
// ------------------------------------------------------------

// ------------------------------------------------------------
// Mapping: State Abbreviations
// ------------------------------------------------------------
// A mapping of full U.S. state names to their respective two-letter
// abbreviations. This helps in shortening state names for display.
// ------------------------------------------------------------
const stateMap = {
  "Alabama": "AL", "Alaska": "AK", "Arizona": "AZ", "Arkansas": "AR",
  "California": "CA", "Colorado": "CO", "Connecticut": "CT", "Delaware": "DE",
  "Florida": "FL", "Georgia": "GA", "Hawaii": "HI", "Idaho": "ID",
  "Illinois": "IL", "Indiana": "IN", "Iowa": "IA", "Kansas": "KS",
  "Kentucky": "KY", "Louisiana": "LA", "Maine": "ME", "Maryland": "MD",
  "Massachusetts": "MA", "Michigan": "MI", "Minnesota": "MN", "Mississippi": "MS",
  "Missouri": "MO", "Montana": "MT", "Nebraska": "NE", "Nevada": "NV",
  "New Hampshire": "NH", "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY",
  "North Carolina": "NC", "North Dakota": "ND", "Ohio": "OH", "Oklahoma": "OK",
  "Oregon": "OR", "Pennsylvania": "PA", "Rhode Island": "RI", "South Carolina": "SC",
  "South Dakota": "SD", "Tennessee": "TN", "Texas": "TX", "Utah": "UT",
  "Vermont": "VT", "Virginia": "VA", "Washington": "WA", "West Virginia": "WV",
  "Wisconsin": "WI", "Wyoming": "WY",
};

// ------------------------------------------------------------
// Function: shortenState
// ------------------------------------------------------------
// This function shortens the full state name to its two-letter
// abbreviation using the `stateMap`. If the state name is not
// found in the map, the function returns the full state name.
//
// It runs when:
// - The function receives the full name of a U.S. state as input.
//
// It outputs:
// - The two-letter abbreviation of the state or the full state name if not found.
// ------------------------------------------------------------
function shortenState(state) {
  return stateMap[state] || state; // Return the abbreviation if found, else return the full name.
}

// ------------------------------------------------------------
// Function: shortenCountry
// ------------------------------------------------------------
// This function shortens the country name "United States" to "USA".
// For all other country names, it returns the name as is.
//
// It runs when:
// - The function receives the name of a country as input.
//
// It outputs:
// - "USA" if the country is "United States", otherwise it returns the original country name.
// ------------------------------------------------------------
function shortenCountry(country) {
  return country === "United States" ? "USA" : country; // Return "USA" if the country is "United States", else return the country name.
}

// ------------------------------------------------------------
// Component: OutfitResult
// ------------------------------------------------------------
// This component is responsible for displaying the weather data
// and the suggested outfit based on the weather condition. It
// uses the `shortenState` and `shortenCountry` functions to
// abbreviate state and country names respectively.
//
// It runs when:
// - The component receives the `data` prop which includes weather information.
//
// It outputs:
// 1. A `div` element with a class of `result-card`.
// 2. The city name, abbreviated state, and abbreviated country.
// 3. The temperature (rounded to the nearest integer) and the weather condition.
// 4. A suggested outfit based on the weather conditions.
// ------------------------------------------------------------
export default function OutfitResult({ data }) {
  // Shorten the state and country using the respective helper functions.
  const shortState = shortenState(data.state); // Shortens the state name (e.g., "California" → "CA").
  const shortCountry = shortenCountry(data.country); // Shortens the country name (e.g., "United States" → "USA").

  return (
    <div className="result-card">
      {/* Display the city, state (abbreviated), and country (abbreviated) */}
      <h2>
        {data.city}, {shortState}, {shortCountry}
      </h2>

      {/* Display the temperature (rounded to nearest integer) and the weather condition */}
      <p>
        {Math.round(data.temp)}°F – {data.condition}
      </p>

      {/* Display a heading for the suggested outfit section */}
      <h3>Suggested Outfit</h3>

      {/* Display the suggested outfit based on the weather data */}
      <p>{data.outfit}</p>
    </div>
  );
}


