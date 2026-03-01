// Import React hooks for managing component state and accessing context
import { useState, useContext } from "react";

// Import the authentication context
import { AuthContext } from "../AuthContext";

// Login form component
export function LoginForm({ onSwitchToSignup }) {

  // State for storing the user's email input
  const [email, setEmail] = useState("");

  // State for storing the user's password input
  const [password, setPassword] = useState("");

  // State for storing any error messages
  const [error, setError] = useState("");

  // State for tracking whether the login request is in progress
  const [loading, setLoading] = useState(false);

  // Extract the login function from the authentication context
  const { login } = useContext(AuthContext);

  // Handles form submission for logging in
  const handleSubmit = async (e) => {
    // Prevent default form submission behavior
    e.preventDefault();

    // Clear previous errors and set loading state
    setError("");
    setLoading(true);

    try {
      // Attempt to log the user in with provided credentials
      await login(email, password);
    } catch (err) {
      // Display error message if login fails
      setError(err.message);
    } finally {
      // Stop loading indicator after request completes
      setLoading(false);
    }
  };

  // Render the login form UI
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        {/* Login form */}
        <form onSubmit={handleSubmit}>
          {/* Email input field */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password input field */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Display error message if one exists */}
          {error && <p className="auth-error">{error}</p>}

          {/* Submit button with loading state */}
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Switch to signup form */}
        <p className="auth-toggle">
          Don't have an account?{" "}
          <button type="button" onClick={onSwitchToSignup} className="link-btn">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}

// Signup form component
export function SignupForm({ onSwitchToLogin }) {

  // State for storing the user's email input
  const [email, setEmail] = useState("");

  // State for storing the user's first name
  const [firstName, setFirstName] = useState("");

  // State for storing the user's last name
  const [lastName, setLastName] = useState("");

  // State for storing the user's password
  const [password, setPassword] = useState("");

  // State for storing the password confirmation
  const [confirmPassword, setConfirmPassword] = useState("");

  // State for storing any error messages
  const [error, setError] = useState("");

  // State for tracking whether the signup request is in progress
  const [loading, setLoading] = useState(false);

  // Extract the signup function from the authentication context
  const { signup } = useContext(AuthContext);

  // Handles form submission for signing up
  const handleSubmit = async (e) => {
    // Prevent default form submission behavior
    e.preventDefault();

    // Clear previous errors and set loading state
    setError("");
    setLoading(true);

    try {
      // Attempt to create a new account with provided information
      await signup(email, firstName, lastName, password, confirmPassword);
    } catch (err) {
      // Display error message if signup fails
      setError(err.message);
    } finally {
      // Stop loading indicator after request completes
      setLoading(false);
    }
  };

  // Render the signup form UI
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Sign Up</h2>

        {/* Signup form */}
        <form onSubmit={handleSubmit}>
          {/* Email input field */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* First name input field */}
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />

          {/* Last name input field */}
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />

          {/* Password input field */}
          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Confirm password input field */}
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {/* Display error message if one exists */}
          {error && <p className="auth-error">{error}</p>}

          {/* Submit button with loading state */}
          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        {/* Switch to login form */}
        <p className="auth-toggle">
          Already have an account?{" "}
          <button type="button" onClick={onSwitchToLogin} className="link-btn">
            Login
          </button>
        </p>
      </div>
    </div>
  );
}