import axios from "axios";

export async function getOutfitForLocation(input) {
  const trimmed = String(input).trim();
  const [mainPart] = trimmed.split(",");

  const geoRes = await axios.get(
    "https://geocoding-api.open-meteo.com/v1/search",
    {
      params: {
        name: mainPart,     // ✅ ZIP OR CITY both go here
        count: 1,
        country: "US",     // keeps ZIP results accurate
      },
    }
  );

  if (!geoRes.data.results || geoRes.data.results.length === 0) {
    throw new Error("Location not found");
  }

  const place = geoRes.data.results[0];

  const cityName = place.name;
  const latitude = place.latitude;
  const longitude = place.longitude;
  const state = place.admin1 || "";
  const country = place.country || "";

  const weatherRes = await axios.get(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude,
        longitude,
        current_weather: true,
        temperature_unit: "fahrenheit",
      },
    }
  );

  const temp = weatherRes.data.current_weather.temperature;
  const conditionCode = weatherRes.data.current_weather.weathercode;

  const condition = decodeWeather(conditionCode);
  const outfit = getOutfitSuggestion(temp, condition);

  return {
    city: cityName,
    state,
    country,
    temp,
    condition,
    outfit,
  };
}


  function decodeWeather(code) {
  if (code === 0) return "Clear";
  if (code <= 3) return "Cloudy";
  if (code <= 55) return "Rain";
  if (code <= 75) return "Snow";
  return "Windy";
}

function getOutfitSuggestion(temp, condition) {
  if (condition === "Rain") 
    return "Waterproof jacket, Long pants, Waterproof shoes, Umbrella";

  if (condition === "Snow") 
    return "Heavy coat, Thermal layer, Gloves, Scarf, Snow boots";

  if (temp >= 90) 
    return "T-shirt, Shorts, Open shoes, Sunglasses, Water bottle";

  if (temp >= 75) 
    return "T-shirt, Light pants or Shorts, Sneakers";

  if (temp >= 60) 
    return "T-shirt with Light jacket, Jeans, Sneakers";

  if (temp >= 45) 
    return "Sweater, Medium jacket, Jeans, Closed shoes";

  if (temp >= 32) 
    return "Thick coat, Layered shirt, Pants, Boots, Gloves";

  if (temp < 32) 
    return "Heavy parka, Thermal layer, Snow boots, Thick gloves, Beanie";
  return "Layered outfit for Safety";
}