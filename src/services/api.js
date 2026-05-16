import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Mock data for demo purposes if API fails
const mockWeather = {
  name: "Toshkent",
  sys: { country: "UZ", sunrise: 1714950000, sunset: 1715000400 },
  main: { temp: 24, feels_like: 23, humidity: 45 },
  wind: { speed: 3.5 },
  weather: [{ main: "Clear", description: "musaffo osmon", icon: "01d" }],
  coord: { lat: 41.2995, lon: 69.2401 }
};

const mockForecast = {
  list: [
    { dt: 1715083200, dt_txt: "2024-05-07 12:00:00", main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "quyoshli", icon: "01d" }] },
    { dt: 1715169600, dt_txt: "2024-05-08 12:00:00", main: { temp_max: 22, temp_min: 16 }, weather: [{ description: "bulutli", icon: "03d" }] },
    { dt: 1715256000, dt_txt: "2024-05-09 12:00:00", main: { temp_max: 20, temp_min: 15 }, weather: [{ description: "yomg'ir", icon: "10d" }] },
    { dt: 1715342400, dt_txt: "2024-05-10 12:00:00", main: { temp_max: 25, temp_min: 17 }, weather: [{ description: "ochiq havo", icon: "01d" }] },
    { dt: 1715428800, dt_txt: "2024-05-11 12:00:00", main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "issiq", icon: "01d" }] }
  ]
};

export const getWeatherByCity = async (city, units = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: { q: city, appid: API_KEY, units }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) return { ...mockWeather, name: `${city}` };
    throw error;
  }
};

export const getWeatherByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: { lat, lon, appid: API_KEY, units }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) return mockWeather;
    throw error;
  }
};

export const getForecastByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: { lat, lon, appid: API_KEY, units }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) return mockForecast;
    throw error;
  }
};
