import React from 'react';
import { Wind, Droplets, Thermometer, Sunrise, Sunset } from 'lucide-react';
import { formatTime } from '../utils/helpers';
import './CurrentWeather.css';

const CurrentWeather = ({ data, units }) => {
  if (!data) return null;

  const tempUnit = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="current-weather glass animate-fade">
      <div className="weather-main">
        <div className="city-info">
          <h2>{data.name}, {data.sys.country}</h2>
          <p className="weather-desc">{data.weather[0].description}</p>
        </div>
        
        <div className="temp-container">
          <img 
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`} 
            alt="ob-havo ikonki"
            className="weather-icon-large"
          />
          <h1 className="temperature">
            {Math.round(data.main.temp)}<span className="unit">{tempUnit}</span>
          </h1>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <Thermometer size={24} />
          <div>
            <p>Tuyulishi</p>
            <h3>{Math.round(data.main.feels_like)}{tempUnit}</h3>
          </div>
        </div>
        <div className="detail-item">
          <Droplets size={24} />
          <div>
            <p>Namlik</p>
            <h3>{data.main.humidity}%</h3>
          </div>
        </div>
        <div className="detail-item">
          <Wind size={24} />
          <div>
            <p>Shamol</p>
            <h3>{data.wind.speed} {speedUnit}</h3>
          </div>
        </div>
        <div className="detail-item">
          <Sunrise size={24} />
          <div>
            <p>Quyosh chiqishi</p>
            <h3>{formatTime(data.sys.sunrise)}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
