function WeatherCard({ weather }) {
  const icon = weather.weather[0].icon;
  const iconURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="card">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <img src={iconURL} alt="weather icon" />
      <h3>{Math.round(weather.main.temp)}°C</h3>
      <p style={{ textTransform: "capitalize" }}>{weather.weather[0].description}</p>
      <p>Humidity: {weather.main.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
