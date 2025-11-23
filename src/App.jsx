import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Weather Now — Animated Version
export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch default weather (example: Visakhapatnam)
  useEffect(() => {
    fetchWeather('Visakhapatnam');
  }, []);

  async function fetchCoordinates(cityName) {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`
    );
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error('City not found');
    }
    return {
      latitude: data.results[0].latitude,
      longitude: data.results[0].longitude,
      name: data.results[0].name,
      country: data.results[0].country,
    };
  }

  async function fetchWeather(cityName) {
    if (!cityName) {
      setError('Please enter a city name');
      return;
    }
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const { latitude, longitude, name, country } = await fetchCoordinates(cityName);
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();
      setWeather({ ...weatherData.current_weather, city: name, country });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Helper motion variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
    exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.4 } },
  };

  const errorVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
  };

  const loadingVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, repeat: Infinity, repeatType: 'reverse' } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-50 flex items-center justify-center p-6 relative">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-sky-700">Weather Now</h1>
          <p className="text-gray-500 text-sm mt-1">Check real-time weather conditions instantly</p>
        </header>
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            onClick={() => fetchWeather(city)}
            className="w-full sm:w-auto px-6 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-all disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </div>

        {/* Error Animation */}
        <AnimatePresence>
          {error && (
            <motion.p
              className="text-red-500 text-sm mb-4 text-center"
              variants={errorVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Weather Card Animation */}
        <AnimatePresence>
          {weather && !loading && (
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gradient-to-br from-sky-50 to-white rounded-xl shadow p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
            >
              <div className="flex-1">
                <h2 className="text-2xl font-semibold">{weather.city}, {weather.country}</h2>
                <h3 className="text-6xl font-bold text-sky-700">{weather.temperature}°C</h3>
                <p className="text-gray-500 text-lg">{mapWeatherCode(weather.weathercode)}</p>
              </div>
              <div className="hidden sm:block w-px h-20 bg-gray-200"></div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">Wind Speed:</span>
                  <span className="font-medium">{weather.windspeed} m/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Wind Direction:</span>
                  <span className="font-medium">{weather.winddirection}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time:</span>
                  <span className="font-medium">{new Date(weather.time).toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Animation */}
        <AnimatePresence>
          {loading && (
            <motion.div
              className="text-center text-sky-600 mt-6"
              variants={loadingVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ fontWeight: 500, fontSize: "1.25rem" }}
            >
              <motion.span
                initial={{ opacity: 0.6, scale: 1 }}
                animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 1.1 }}
              >
                Fetching weather data...
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-400 text-sm">
          Data from Open-Meteo • Built for Jamie (Outdoor Enthusiast)
        </footer>
      </div>
    </div>
  );
}

// -------------------- Helper Function --------------------
function mapWeatherCode(code) {
  const map = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    51: 'Drizzle',
    61: 'Rain',
    71: 'Snow',
    80: 'Showers',
    95: 'Thunderstorm'
  };
  return map[code] || 'Unknown';
}
