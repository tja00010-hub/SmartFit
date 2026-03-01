// Import React utilities for creating context and managing state/lifecycle
import { createContext, useState, useEffect } from "react";

// Create an authentication context that can be used across the app
export const AuthContext = createContext();

// Base URL for the backend authentication API
const API_URL = "https://smartfit-api.azurewebsites.net";

// AuthProvider component wraps the app and provides auth-related state and functions
export function AuthProvider({ children }) {

  // Stores the currently authenticated user object (null if not logged in)
  const [user, setUser] = useState(null);

  // Tracks whether authentication-related checks are still running
  const [loading, setLoading] = useState(true);

  // Stores the JWT token, initially read from localStorage if it exists
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Runs once when the component mounts
  // If a token exists, verify it with the backend
  // Otherwise, stop the loading state
  useEffect(() => {
    if (token) {
      verifyToken(token);
    } else {
      setLoading(false);
    }
  }, []);

  // Verifies the JWT token with the backend API
  const verifyToken = async (tk) => {
    try {
      // Send token to the server for validation
      const res = await fetch(`${API_URL}/api/auth/verify`, {
        headers: { Authorization: `Bearer ${tk}` },
      });

      // If the token is valid, store the returned user data
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        // If invalid, remove the token and reset auth state
        localStorage.removeItem("token");
        setToken(null);
      }
    } catch (err) {
      // Log any network or server errors during verification
      console.error("Token verification failed:", err);
    } finally {
      // Mark loading as complete regardless of success or failure
      setLoading(false);
    }
  };

  // Sends a signup request to the backend
  const signup = async (email, firstName, lastName, password, confirmPassword) => {
    const res = await fetch(`${API_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, firstName, lastName, password, confirmPassword }),
    });

    // Parse the response body
    const data = await res.json();

    // Throw an error if the request failed
    if (!res.ok) throw new Error(data.error);

    // Save the token and update auth state on successful signup
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUser(data.user);

    return data;
  };

  // Sends a login request to the backend
  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    // Parse the response body
    const data = await res.json();

    // Throw an error if login failed
    if (!res.ok) throw new Error(data.error);

    // Save the token and update auth state on successful login
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUser(data.user);

    return data;
  };

  // Logs the user out by clearing stored authentication data
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  // Provide auth state and functions to all child components
  return (
    <AuthContext.Provider value={{ user, loading, token, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}