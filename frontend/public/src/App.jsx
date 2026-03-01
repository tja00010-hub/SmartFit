import { useState, useContext, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { LoginForm, SignupForm } from "./components/AuthForms";
import LocationForm from "./components/LocationForm";
import WeatherDetail from "./components/WeatherDetail";
import AccountPage from "./pages/AccountPage";
import { fetchOutfit } from "./api";

function App() {
  const { user, loading: authLoading, logout } = useContext(AuthContext);
  const [isLoginView, setIsLoginView] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState("home");

  // Reset to home page when user logs in
  useEffect(() => {
    if (user) {
      setCurrentPage("home");
    }
  }, [user]);

  if (authLoading) {
    return <div className="app-container"><p className="hint">Loading...</p></div>;
  }

  if (!user) {
    return (
      <div className="app-container">
        {isLoginView ? (
          <LoginForm onSwitchToSignup={() => setIsLoginView(false)} />
        ) : (
          <SignupForm onSwitchToLogin={() => setIsLoginView(true)} />
        )}
      </div>
    );
  }

  if (currentPage === "account") {
    return <AccountPage onBack={() => setCurrentPage("home")} />;
  }

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await fetchOutfit(city);
      setResult(data);
    } catch (err) {
      setError("Could not find that location.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-app">
      {/* Header */}
      <div className="weather-header">
        <h1 className="app-title">Weather Outfit</h1>
        <div className="header-actions">
          <span className="user-name">{user.firstName} {user.lastName}</span>
          <button 
            onClick={() => setCurrentPage("account")} 
            className="icon-btn"
            title="Account"
          >
            👤
          </button>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="weather-main">
        {/* Search Bar */}
        <div className="search-section">
          <LocationForm onSearch={handleSearch} />
        </div>

        {error && <div className="error-banner">{error}</div>}
        {loading && <div className="loading-banner">Loading weather...</div>}

        {result ? (
          <>
            {/* Large Weather Card */}
            <div className="weather-card-large">
              <div className="weather-header-info">
                <div className="location-info">
                  <h2 className="location-name">
                    {result.city}, {result.state}
                  </h2>
                  <p className="location-detail">{result.country}</p>
                </div>
                <div className="weather-icon-large">
                  {result.condition === "Clear" && "☀️"}
                  {result.condition === "Cloudy" && "☁️"}
                  {result.condition === "Rain" && "🌧️"}
                  {result.condition === "Snow" && "❄️"}
                  {result.condition === "Windy" && "💨"}
                </div>
              </div>

              <div className="temp-display">
                <div className="temp-value">{Math.round(result.temp)}°</div>
                <div className="temp-info">
                  <p className="condition">{result.condition}</p>
                  <p className="feels-like">Feels like {Math.round(result.temp - 2)}°</p>
                </div>
              </div>

              <div className="outfit-suggestion-card">
                <h3>Suggested Outfit</h3>
                <p className="outfit-text">{result.outfit}</p>
              </div>
            </div>

            {/* Weather Details Grid */}
            <div className="weather-details">
              <WeatherDetail 
                label="Condition" 
                value={result.condition}
                icon="📊"
              />
              <WeatherDetail 
                label="Temperature" 
                value={`${Math.round(result.temp)}°F`}
                icon="🌡️"
              />
              <WeatherDetail 
                label="Location" 
                value={`${result.city}, ${result.state}`}
                icon="📍"
              />
              <WeatherDetail 
                label="Country" 
                value={result.country}
                icon="🌍"
              />
            </div>
          </>
        ) : (
          !loading && (
            <div className="empty-state">
              <p className="empty-icon">🌤️</p>
              <p className="empty-text">Enter a city or ZIP code to see weather and outfit suggestions</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;