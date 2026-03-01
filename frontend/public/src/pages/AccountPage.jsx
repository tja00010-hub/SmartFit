import { useContext, useState } from "react";
import { AuthContext } from "../AuthContext";

export default function AccountPage({ onBack }) {
  // Access the logged-in user and logout function from AuthContext
  const { user, logout } = useContext(AuthContext);

  // Tracks whether the delete-account confirmation UI should be shown
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Logs the user out of the app
  const handleLogout = () => {
    logout();
  };

  // Handles account deletion (in a real app, you'd call a backend API)
  const handleDeleteAccount = () => {
    logout(); // For now, deleting just logs out the user
  };

  // Navigates back to the previous page (Home)
  const handleGoBack = () => {
    onBack();
  };

  return (
    <div className="account-page">
      <div className="account-container">

        {/* Back button to return to the home screen */}
        <button onClick={handleGoBack} className="back-btn">
          ← Back to Home
        </button>

        <h1>Account Settings</h1>

        {/* Profile Information Card */}
        <div className="account-card">
          <h2>Profile Information</h2>

          <div className="profile-info">

            {/* First Name */}
            <div className="info-item">
              <label>First Name</label>
              <p>{user?.firstName}</p>
            </div>

            {/* Last Name */}
            <div className="info-item">
              <label>Last Name</label>
              <p>{user?.lastName}</p>
            </div>

            {/* Email */}
            <div className="info-item">
              <label>Email</label>
              <p>{user?.email}</p>
            </div>

            {/* Placeholder date for account creation */}
            <div className="info-item">
              <label>Member Since</label>
              <p>{new Date().toLocaleDateString()}</p>
            </div>

          </div>
        </div>

        {/* Security Section */}
        <div className="account-card">
          <h2>Security</h2>

          <div className="security-section">
            <p>Your password is securely encrypted and stored.</p>

            {/* Future feature: password update flow */}
            <button className="btn-secondary">Change Password</button>
          </div>
        </div>

        {/* Session Information */}
        <div className="account-card">
          <h2>Session</h2>
          <p>You are currently logged in to your account.</p>

          {/* Logout button */}
          <button onClick={handleLogout} className="btn-danger">
            Logout
          </button>
        </div>

        {/* Danger Zone – account deletion */}
        <div className="account-card danger-zone">
          <h2>Danger Zone</h2>
          <p>Permanently delete your account and all associated data.</p>

          {/* If not confirming yet, show delete button */}
          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="btn-delete"
            >
              Delete Account
            </button>
          ) : (
            /* If user clicked delete, show confirmation prompt */
            <div className="delete-confirm">
              <p className="warning">
                ⚠️ This action cannot be undone. All your data will be permanently deleted.
              </p>

              <div className="confirm-buttons">

                {/* Confirm delete */}
                <button
                  onClick={handleDeleteAccount}
                  className="btn-delete confirm"
                >
                  Yes, Delete My Account
                </button>

                {/* Cancel delete */}
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}