import React from "react";

export default function CurrentWeather({ data, unit }) {
  const icon = data.weather[0].icon;
  const iconURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  const tempUnit = unit === "metric" ? "°C" : "°F";

  return (
    <div className="current-card">
      <div className="left">
        <h2>{data.name}, {data.sys.country}</h2>
        <div className="temp">{Math.round(data.main.temp)}{tempUnit}</div>
        <div className="desc" style={{textTransform: "capitalize"}}>{data.weather[0].description}</div>
        <div className="meta">Humidity: {data.main.humidity}% • Wind: {Math.round(data.wind.speed)} {unit === "metric" ? "m/s" : "mph"}</div>
      </div>
      <div className="right">
        <img src={iconURL} alt="icon" />
      </div>
    </div>
  );
}
