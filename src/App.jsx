import React, { useState } from "react";
import "./style.css";

function App() {
  const API_KEY = "99901a8d2f0a6c7ad8418a68400298bb"; // your key
  const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const checkWeather = async (cityName) => {
    try {
      const res = await fetch(
        `${BASE_URL}?q=${cityName}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        setError("Invalid City");
        setWeather(null);
        return;
      }

      const data = await res.json();
      setWeather({
        name: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: data.wind.speed,
        condition: data.weather[0].main,
      });
      setError("");
    } catch {
      setError("Something went wrong!");
      setWeather(null);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim() !== "") checkWeather(city);
    else setError("Please enter a city");
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Clouds":
        return "/images/clouds.png";
      case "Clear":
        return "/images/clear.png";
      case "Drizzle":
        return "/images/drizzle.png";
      case "Mist":
        return "/images/mist.png";
      case "Rain":
        return "/images/rain.png";
      case "Snow":
        return "/images/snow.png";
      default:
        return "/images/clear.png";
    }
  };

  return (
    <div className="container">
      <h1>Nikhil's Weather App</h1>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn" type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather">
          <div className="weather-icon">
            <img src={getWeatherIcon(weather.condition)} alt="icon" />
            <h1>{weather.temp}°C</h1>
            <h2>{weather.name}</h2>
          </div>

          <div className="details">
            <div className="col">
              <img src="/images/humidity.png" alt="humidity" />
              <p>{weather.humidity}%</p>
              <p>Humidity</p>
            </div>

            <div className="col">
              <img src="/images/wind.png" alt="wind" />
              <p>{weather.wind} km/h</p>
              <p>Wind</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
