WeatherDetail.jsx


/**
 * WeatherDetail Component
 *
 * Displays a single weather-related data point, including an icon,
 * a descriptive label, and the corresponding value.
 *
 * @param {Object} props
 * @param {string} props.label - The name of the weather metric (e.g., "Humidity", "Wind Speed")
 * @param {string|number} props.value - The value associated with the weather metric
 * @param {JSX.Element} props.icon - Icon representing the weather metric
 */

export default function WeatherDetail({ label, value, icon }) {
  return (
    <div className="detail-item">
      {/* Icon representing the weather metric */}
      <div className="detail-icon">{icon}</div>

      {/* Textual weather information */}
      <div className="detail-content">
        <p className="detail-label">{label}</p>
        <p className="detail-value">{value}</p>
      </div>
    </div>
  );
}
