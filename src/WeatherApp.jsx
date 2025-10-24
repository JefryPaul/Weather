// src/WeatherApp.jsx
import React, { useState } from "react";

function WeatherApp() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);

    const API_KEY = "6eb1714825b8da67293d592bf74dd525";

    function fetchWeather() {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setWeather(data);
            });
    }

    return (
        <div className="text-center" style={{ backgroundColor: "#cce7ff", minHeight: "100vh", paddingTop: "50px" }}>
            <h1 className="mb-4">Weather App</h1>

            <div className="mb-3">
                <input
                    type="text"
                    className="form-control w-50 mx-auto"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
            </div>

            <button className="btn btn-primary mb-3" onClick={fetchWeather}>
                Get Weather
            </button>

            {weather && weather.main && (
                <div className="table-responsive w-50 mx-auto">
                    <table className="table table-bordered table-striped">
                        <thead className="table-success">
                            <tr>
                                <th>City</th>
                                <th>Description</th>
                                <th>Temperature (°C)</th>
                                <th>Humidity (%)</th>
                                <th>Wind Speed (m/s)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{weather.name}</td>
                                <td className="text-capitalize">{weather.weather[0].description}</td>
                                <td>{weather.main.temp}</td>
                                <td>{weather.main.humidity}</td>
                                <td>{weather.wind.speed}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

            {weather && weather.cod === "404" && (
                <p className="text-danger">City not found!</p>
            )}
        </div>
    );
}

export default WeatherApp;
