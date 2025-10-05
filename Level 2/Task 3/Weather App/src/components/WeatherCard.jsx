import React from 'react';
import sunny from '../images/sunny.png';
import cloudy from '../images/cloudy.png';
import rainy from '../images/rainy.png';
import windy from '../images/windy.png';

function WeatherCard({ data }) {
  if (!data || !data.sys) {
    return <p className="error">Weather data not found. Please try again.</p>;
  }

  const getWeatherIcon = (main) => {
    if(main === 'Clear') return sunny;
    if(main === 'Clouds') return cloudy;
    if(main === 'Rain') return rainy;
    if(main === 'Wind') return windy;
    return sunny;
  };

  return (
    <div className="weather-card">
      <h2>{data.name}, {data.sys.country}</h2>
      <img src={getWeatherIcon(data.weather[0].main)} alt={data.weather[0].main} className="weather-icon" />
      <p className="temp">{Math.round(data.main.temp)}°C</p>
      <p className="desc">{data.weather[0].main}</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Wind: {data.wind.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;
