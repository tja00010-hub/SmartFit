// Import Express framework
import express from "express";

// Import the service function that determines outfit recommendations
// based on the provided location
import { getOutfitForLocation } from "../services/weatherService.js";

// Create a new Express router instance
const router = express.Router();

// Handle GET requests to the base route
router.get("/", async (req, res) => {

  // Extract the city/location input from the query parameters
  const { input } = req.query; // Get city from frontend

  // If no city was provided, return a 400 Bad Request response
  if (!input) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    // Call the weather service logic to get an outfit recommendation
    const result = await getOutfitForLocation(input); // Call logic file

    // Send the result back to the frontend as JSON
    res.json(result); // Send back to frontend
  } catch (err) {

    // Log the full error details for debugging purposes
    // If available, log the response data from the failed request
    console.error("FULL ERROR:", err.response?.data || err.message); // <-- shows real problem

    // Return a generic server error response to the client
    res.status(500).json({ error: "Server error" });
  }
});

// Export the router so it can be used by the main Express app
export default router;