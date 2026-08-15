import React, { useState, useEffect } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { get } from "../services/api";
import "./style/Weather.css";


function Weather() {
    const [city, setCity] = useState("Indore");
    const [searchInput, setSearchInput] = useState("Indore");

    // States for data
    const [currentWeather, setCurrentWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [locationWeather, setLocationWeather] = useState(null);
    const [history, setHistory] = useState([]);
    const [alerts, setAlerts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchWeatherData = async (cityName) => {
        setLoading(true);
        setError("");

        try {
            const [
                currentData,
                forecastData,
                locationData,
                historyData,
                alertsData,
            ] = await Promise.all([
                get(`/weather/current?city=${encodeURIComponent(cityName)}`),

                get(`/weather/forecast?city=${encodeURIComponent(cityName)}`),

                get(`/weather/location?lat=22.7196&lon=75.8577`),

                get(`/weather/history?city=${encodeURIComponent(cityName)}`),

                get(`/weather/alerts?city=${encodeURIComponent(cityName)}`),
            ]);

            setCurrentWeather(currentData.data);
            setForecast(forecastData.data);
            setLocationWeather(locationData);
            setHistory(historyData || []);
            setAlerts(alertsData || []);

        } catch (err) {
            console.error("Weather fetch error:", err);
            setError(err.message || "Failed to load weather data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeatherData(city);
    }, [city]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            setCity(searchInput.trim());
        }
    };

    // Format date for chart
    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    // Prepare chart data
    const chartData = history.map((item) => ({
        time: formatDate(item.fetchedAt),
        temperature: item.temperature,
        humidity: item.humidity,
        windSpeed: item.windSpeed,
    }));

    // Loading skeleton
    if (loading) {
        return (
            <div className="weather-page">
                <Navbar />
                <main className="weather-main">
                    <div className="skeleton-header"></div>
                    <div className="skeleton-grid">
                        <div className="skeleton-card"></div>
                        <div className="skeleton-card"></div>
                        <div className="skeleton-card"></div>
                    </div>
                    <div className="skeleton-chart"></div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="weather-page">
            <Navbar />

            <main className="weather-main">
                {/* ===== HEADER ===== */}
                <div className="weather-header glass">
                    <div className="header-left">
                        <h1>
                            <i className="fas fa-cloud-sun"></i> Weather Dashboard
                        </h1>
                        <p>Real‑time weather insights for your farming decisions</p>
                    </div>
                    <form onSubmit={handleSearch} className="search-form">
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Enter city name..."
                            className="search-input"
                        />
                        <button type="submit" className="search-btn">
                            <i className="fas fa-search"></i>
                        </button>
                    </form>
                </div>

                {/* ===== ERROR ===== */}
                {error && (
                    <div className="error-box glass">
                        <i className="fas fa-exclamation-circle"></i>
                        <p>{error}</p>
                    </div>
                )}

                {/* ===== CURRENT WEATHER ===== */}
                {currentWeather && (
                    <section className="current-weather glass">
                        <h2>
                            <i className="fas fa-map-pin"></i> Current Weather in {currentWeather.city}
                        </h2>
                        <div className="weather-grid">
                            <div className="weather-item">
                                <i className="fas fa-thermometer-half"></i>
                                <span className="label">Temperature</span>
                                <span className="value">{currentWeather.temperature}°C</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-tint"></i>
                                <span className="label">Humidity</span>
                                <span className="value">{currentWeather.humidity}%</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-wind"></i>
                                <span className="label">Wind Speed</span>
                                <span className="value">{currentWeather.windSpeed} km/h</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-cloud"></i>
                                <span className="label">Condition</span>
                                <span className="value">{currentWeather.description}</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-clock"></i>
                                <span className="label">Updated</span>
                                <span className="value">
                                    {new Date(currentWeather.fetchedAt).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </section>
                )}

                {/* ===== LOCATION BASED ===== */}
                {locationWeather && (
                    <section className="location-weather glass">
                        <h2>
                            <i className="fas fa-location-dot"></i> Location‑Based Weather
                        </h2>
                        <div className="weather-grid">
                            <div className="weather-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <span className="label">City</span>
                                <span className="value">{locationWeather.city}</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-thermometer-half"></i>
                                <span className="label">Temperature</span>
                                <span className="value">{locationWeather.temperature}°C</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-tint"></i>
                                <span className="label">Humidity</span>
                                <span className="value">{locationWeather.humidity}%</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-wind"></i>
                                <span className="label">Wind Speed</span>
                                <span className="value">{locationWeather.windSpeed} km/h</span>
                            </div>
                            <div className="weather-item">
                                <i className="fas fa-cloud"></i>
                                <span className="label">Condition</span>
                                <span className="value">{locationWeather.description}</span>
                            </div>
                        </div>
                    </section>
                )}

                {/* ===== FORECAST ===== */}
                {forecast && forecast.forecast && forecast.forecast.length > 0 && (
                    <section className="forecast glass">
                        <h2>
                            <i className="fas fa-calendar-alt"></i> 5‑Day Forecast
                        </h2>
                        <div className="forecast-grid">
                            {forecast.forecast.map((day, idx) => (
                                <div className="forecast-item" key={idx}>
                                    <div className="forecast-date">
                                        {new Date(day.date).toLocaleDateString([], {
                                            weekday: "short",
                                            day: "numeric",
                                        })}
                                    </div>
                                    <i className="fas fa-cloud-sun"></i>
                                    <div className="forecast-temp">{day.temperature}°C</div>
                                    <div className="forecast-desc">{day.description}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* ===== HISTORY CHART ===== */}
                {history.length > 0 && (
                    <section className="history-chart glass">
                        <h2>
                            <i className="fas fa-chart-line"></i> Temperature & Humidity History
                        </h2>
                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="time" stroke="#b8d0b8" />
                                    <YAxis stroke="#b8d0b8" />
                                    <Tooltip
                                        contentStyle={{
                                            background: "rgba(0,0,0,0.7)",
                                            border: "none",
                                            borderRadius: "8px",
                                            color: "#fff",
                                        }}
                                    />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="temperature"
                                        stroke="#a5d6a7"
                                        strokeWidth={2}
                                        dot={{ fill: "#a5d6a7" }}
                                        activeDot={{ r: 6 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="humidity"
                                        stroke="#42a5f5"
                                        strokeWidth={2}
                                        dot={{ fill: "#42a5f5" }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </section>
                )}

                {alerts.length > 0 && (
                    <section className="alerts glass">
                        <h2>
                            <i className="fas fa-exclamation-triangle"></i> Weather Alerts
                        </h2>
                        <div className="alerts-list">
                            {alerts.map((alert, idx) => (
                                <div className="alert-item" key={idx}>
                                    <div className="alert-type">{alert.alertType}</div>
                                    <div className="alert-message">{alert.message}</div>
                                    <div className="alert-time">
                                        {new Date(alert.createdAt).toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* ===== FOOTER NOTE ===== */}
                <div className="weather-footer-note glass">
                    <div className="note-icon">
                        <i className="fas fa-satellite"></i>
                    </div>
                    <div className="note-text">
                        <p>
                            Weather data is updated every hour. Plan your farming activities
                            with confidence.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Weather;