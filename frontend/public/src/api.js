// ======================================================
// API CONFIGURATION
// ======================================================

// This is where the frontend talks to the backend.
// All API requests in this file are built using this base URL.
const BACKEND_URL = "https://smartfit-api.azurewebsites.net";

// ======================================================
// WEATHER / OUTFIT RECOMMENDATION
// ======================================================

/**
 * Fetches an outfit recommendation from the backend based on user input.
 *
 * @param {string} input - Free-form user input (e.g., location, weather, style preferences)
 * @returns {Promise<Object>} - Parsed JSON response containing outfit suggestions
 * @throws {Error} - Throws an error if the request fails or the server returns a non-OK status
 */
export async function fetchOutfit(input) {
  // Send a GET request to the outfit endpoint with URL-encoded user input
  const res = await fetch(
    `${BACKEND_URL}/api/outfit?input=${encodeURIComponent(input)}`
  );
  // If the response is not successful, extract and throw the error message
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Request failed");
  }
  // Parse and return the JSON response from the backend
  return res.json();
}

// ======================================================
// AUTHENTICATION: SIGNUP
// ======================================================

/**
 * Creates a new user account.
 *
 * @param {string} email - User's email address
 * @param {string} firstName - User's first name
 * @param {string} lastName - User's last name
 * @param {string} password - User's password
 * @param {string} confirmPassword - Confirmation of the user's password
 * @returns {Promise<Object>} - Parsed JSON response from the backend
 * @throws {Error} - Throws an error if signup fails
 */
export async function signup(
  email,
  firstName,
  lastName,
  password,
  confirmPassword
) {
  // Send a POST request to the signup endpoint with user details
  const res = await fetch(`${BACKEND_URL}/api/auth/signup`, {
    method: "POST",
    headers: {
       // Inform the backend that the request body is JSON
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      firstName,
      lastName,
      password,
      confirmPassword,
    }),
    
  });
  // Parse the response body as JSON
  const data = await res.json();
  // If the response indicates an error, throw it
  if (!res.ok) {
    throw new Error(data.error || "Signup failed");
    }
   // Return successful signup response data
  return data;
}

// ======================================================
// AUTHENTICATION: LOGIN
// ======================================================

/**
 * Logs a user into the application.
 *
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<Object>} - Parsed JSON response containing authentication data
 * @throws {Error} - Throws an error if login fails
 */
export async function login(email, password) {
   // Send a POST request to the login endpoint with credentials
  const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      // Inform the backend that the request body is JSON
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });
  // Parse the response body as JSON
  const data = await res.json();
  // If authentication fails, throw an error
  if (!res.ok) {
    throw new Error(data.error || "Login failed");
  }
  // Return successful login response data
  return data;
}
