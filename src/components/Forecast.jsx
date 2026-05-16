import React from 'react';
import { formatDate } from '../utils/helpers';
import './Forecast.css';

const Forecast = ({ data, units }) => {
  if (!data || !data.list) return null;

  const tempUnit = units === 'metric' ? '°C' : '°F';
  
  // Har kun uchun eng yaqin ma'lumotni olish (12:00 dagi)
  const dailyData = data.list.filter((reading) => reading.dt_txt.includes("12:00:00"));

  return (
    <div className="forecast-container glass animate-fade" style={{ animationDelay: '0.2s' }}>
      <h3 className="forecast-title">Kelgusi kunlar ob-havosi</h3>
      <div className="forecast-list">
        {dailyData.map((item, index) => (
          <div key={index} className="forecast-item">
            <p className="forecast-date">{formatDate(item.dt)}</p>
            <img 
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} 
              alt="weather icon"
              className="forecast-icon"
            />
            <p className="forecast-temp">
              {Math.round(item.main.temp_max)}° 
              <span className="min-temp"> {Math.round(item.main.temp_min)}°</span>
            </p>
            <p className="forecast-desc">{item.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
