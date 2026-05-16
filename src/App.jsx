import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { getWeatherByCity, getWeatherByCoords, getForecastByCoords } from './services/api';
import { getBackgroundByCondition } from './utils/helpers';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState('metric'); // metric (C), imperial (F)

  // Initialization and LocalStorage
  useEffect(() => {
    // "(Demo)" bilan saqlangan shaharni aniqlab, tozalab tashlash
    let lastCity = localStorage.getItem('lastCity');
    if (lastCity && lastCity.includes('(Demo)')) {
      localStorage.removeItem('lastCity');
      lastCity = null;
    }
    fetchWeatherByCity(lastCity || 'Toshkent', units);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWeatherByCity = async (city, currentUnits = units) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(city, currentUnits);
      setWeatherData(data);
      localStorage.setItem('lastCity', data.name);
      
      if (data.coord) {
        const forecast = await getForecastByCoords(data.coord.lat, data.coord.lon, currentUnits);
        setForecastData(forecast);
      }
    } catch (err) {
      setError("Shahar topilmadi yoki API da xatolik yuz berdi. Qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon, currentUnits = units) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCoords(lat, lon, currentUnits);
      setWeatherData(data);
      localStorage.setItem('lastCity', data.name);
      
      const forecast = await getForecastByCoords(lat, lon, currentUnits);
      setForecastData(forecast);
    } catch (err) {
      setError("Joylashuv bo'yicha ma'lumot olishning imkoni bo'lmadi.");
    } finally {
      setLoading(false);
    }
  };

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      setError(null);
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude, units);
        },
        (err) => {
          setLoading(false);
          setError("Joylashuvni aniqlash ruxsat etilmadi.");
        }
      );
    } else {
      setError("Sizning brauzeringiz Geolocation'ni qo'llab-quvvatlamaydi.");
    }
  };

  const toggleUnits = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(newUnits);
    // Refresh with new units
    if (weatherData) {
      if (weatherData.coord) {
        fetchWeatherByCoords(weatherData.coord.lat, weatherData.coord.lon, newUnits);
      } else {
        fetchWeatherByCity(weatherData.name, newUnits);
      }
    }
  };

  // Set body background dynamically
  useEffect(() => {
    if (weatherData && weatherData.weather) {
      document.body.style.backgroundImage = getBackgroundByCondition(weatherData.weather[0].main);
    }
  }, [weatherData]);

  // Avtomatik yangilanish: har 5 daqiqada (300,000 ms)
  useEffect(() => {
    const interval = setInterval(() => {
      const lastCity = localStorage.getItem('lastCity');
      if (lastCity && !loading) {
        // Faqat shahar nomi (Demo) bo'lmasa yoki tozalangan bo'lsa
        if (!lastCity.includes('(Demo)')) {
          fetchWeatherByCity(lastCity, units);
        }
      }
    }, 300000); // 5 daqiqa

    return () => clearInterval(interval);
  }, [units, loading]); // units yoki loading holatiga qarab yangilanadi

  return (
    <div className="app-container">
      <header className="app-header animate-fade">
        <h1 className="logo">🌤 Ob-havo</h1>
        <button className="unit-toggle glass" onClick={toggleUnits}>
          {units === 'metric' ? 'Selsiy (°C)' : 'Farengeyt (°F)'}
        </button>
      </header>

      <SearchBar onSearch={(city) => fetchWeatherByCity(city, units)} onLocationClick={handleLocationClick} />

      {loading && (
        <div className="spinner-container animate-fade">
          <div className="spinner"></div>
          <p>Ma'lumotlar yuklanmoqda...</p>
        </div>
      )}

      {error && (
        <div className="error-message glass-dark animate-fade">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && weatherData && (
        <main>
          <CurrentWeather data={weatherData} units={units} />
          <Forecast data={forecastData} units={units} />
        </main>
      )}
      
      <footer className="app-footer">
        <p>Premium UI Weather Dashboard &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
