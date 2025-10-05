import React, { useState } from 'react';

function WeatherForm({ setWeatherData }) {
  const [city, setCity] = useState('');

  const fetchWeather = async (e) => {
    e.preventDefault();
    const apiKey = 'b8fdb0824779035debad8dd972925079';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.cod === 200) {
        setWeatherData(data);
      } else {
        setWeatherData(null);
        alert('City not found. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setWeatherData(null);
      alert('Error fetching weather data.');
    }
    setCity('');
  };

  return (
    <form onSubmit={fetchWeather} className="weather-form">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
      />
      <button type="submit">Get Weather</button>
    </form>
  );
}

export default WeatherForm;
