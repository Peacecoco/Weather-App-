import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  // expanded icon mapping
  const allIcons = {
    clear: clear_icon,
    clouds: cloud_icon,
    cloudy: cloud_icon,
    drizzle: drizzle_icon,
    rain: rain_icon,
    rainy: rain_icon,
    snow: snow_icon,
    mist: cloud_icon,
    haze: cloud_icon,
    fog: cloud_icon,
    thunderstorm: rain_icon,
  };

  const search = async (city) => {
    if (!city) {
      alert("Enter City Name");
      return;
    }

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/weather/${city}`);
      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const data = await response.json();
      console.log("From API:", data);

      const condition = data.condition?.toLowerCase() || "clear";
      let matchedIcon = clear_icon;

      // loop through keys to match similar words
      for (const key in allIcons) {
        if (condition.includes(key)) {
          matchedIcon = allIcons[key];
          break;
        }
      }

      setWeatherData({
        humidity: data.humidity,
        windSpeed: data.wind_speed || data.windSpeed,
        temperature: Math.floor(data.temperature),
        location: data.city || city,
        icon: matchedIcon,
      });

      setError(null);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch weather data");
      setWeatherData(null);
    }
  };

  useEffect(() => {
    // try to get user's current location weather first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(
              `http://127.0.0.1:8000/api/weather/coords?lat=${latitude}&lon=${longitude}`
            );
            if (response.ok) {
              const data = await response.json();
              const city = data.city || "Your Location";
              search(city);
            } else {
              search("Lagos");
            }
          } catch {
            search("Lagos");
          }
        },
        () => search("Lagos")
      );
    } else {
      search("Lagos");
    }
  }, []);

  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search city..." />
        <img
          src={search_icon}
          alt="search"
          onClick={() => search(inputRef.current.value)}
        />
      </div>

      {error && <p className="error-text">{error}</p>}

      {weatherData ? (
        <>
          <img src={weatherData.icon} alt="weather" className="weather-icon" />
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="humidity" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={wind_icon} alt="wind" />
              <div>
                <p>{weatherData.windSpeed} Km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        !error && <p className="loading-text">Fetching weather data...</p>
      )}
    </div>
  );
};

export default Weather;
