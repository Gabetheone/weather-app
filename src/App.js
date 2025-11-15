import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
  console.log("API_KEY from env:", API_KEY);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(
              city
          )}&aqi=no`
      );

      if (!res.ok) {
        if (res.status === 400) {
          throw new Error("City not found. Try another one.");
        } else {
          throw new Error("Error fetching weather data.");
        }
      }

      const data = await res.json();

      setWeather({
        name: data.location.name,
        country: data.location.country,
        tempC: data.current.temp_c,
        tempF: data.current.temp_f,
        feelsLikeC: data.current.feelslike_c,
        feelsLikeF: data.current.feelslike_f,
        desc: data.current.condition.text,
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="app">
        <div className="card">
          <h1 className="title">Weather App</h1>

          <form onSubmit={handleSubmit} className="form">
            <input
                type="text"
                placeholder="Enter a city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" disabled={!city.trim() || loading}>
              {loading ? "Loading..." : "Get Weather"}
            </button>
          </form>

          {error && <p className="error">{error}</p>}

          {weather && (
              <div className="weather-result">
                <h2>
                  {weather.name}, {weather.country}
                </h2>
                <p className="temp">
                  {weather.tempF.toFixed(1)} °F / {weather.tempC.toFixed(1)} °C
                </p>
                <p className="feels">
                  Feels like {weather.feelsLikeF.toFixed(1)} °F / {weather.feelsLikeC.toFixed(1)} °C
                </p>

                <p className="desc">
                  {weather.desc.charAt(0).toUpperCase() + weather.desc.slice(1)}
                </p>
              </div>
          )}
        </div>
      </div>
  );
}

export default App;
