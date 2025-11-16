import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSearch, FaHistory } from "react-icons/fa";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import History from "./components/History";
import UnitToggle from "./components/UnitToggle";
import Loader from "./components/Loader";

const API_KEY = process.env.REACT_APP_WEATHER_KEY;

function App() {
  const [city, setCity] = useState("");
  const [unit, setUnit] = useState("metric"); // metric = °C, imperial = °F
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("weather_history")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("weather_history", JSON.stringify(history));
  }, [history]);

  const addToHistory = (name) => {
    setHistory((h) => {
      const newH = [name, ...h.filter((x) => x !== name)].slice(0, 6);
      return newH;
    });
  };

  const formatQuery = (q) => q.trim();

  const fetchWeather = async (qCity) => {
    const q = formatQuery(qCity || city);
    if (!q) {
      setError("Please enter city name");
      return;
    }
    setError("");
    setLoading(true);
    setCurrent(null);
    setForecast([]);

    try {
      // 1) Get current weather (to get lat/lon)
      const curUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=${unit}&appid=${API_KEY}`;
      const curRes = await axios.get(curUrl);

      setCurrent(curRes.data);

      // 2) Get 5 day forecast (3-hour steps) and reduce to daily
      const cityId = curRes.data.id;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?id=${cityId}&units=${unit}&appid=${API_KEY}`;
      const fRes = await axios.get(forecastUrl);

      // reduce 3-hourly to daily items (pick midday entry if present)
      const daily = {};
      fRes.data.list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];
        if (!daily[date]) daily[date] = [];
        daily[date].push(item);
      });

      const dailyArr = Object.keys(daily).slice(0, 6).map((date) => {
        const items = daily[date];
        // pick item closest to 12:00
        const pick = items.reduce((prev, cur) => {
          const prevDiff = Math.abs(new Date(`${prev.dt_txt}`).getHours() - 12);
          const curDiff = Math.abs(new Date(`${cur.dt_txt}`).getHours() - 12);
          return curDiff < prevDiff ? cur : prev;
        }, items[0]);
        return {
          date,
          temps: items.map(i => i.main.temp),
          temp: pick.main.temp,
          icon: pick.weather[0].icon,
          desc: pick.weather[0].description
        };
      });

      setForecast(dailyArr);
      addToHistory(`${curRes.data.name}, ${curRes.data.sys.country}`);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 404) setError("City not found. Try another.");
      else setError("Failed to fetch weather. Check your API key or network.");
    } finally {
      setLoading(false);
    }
  };

  const handleHistoryClick = (item) => {
    setCity(item);
    fetchWeather(item);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className={`app ${current ? (current.weather[0].main || "").toLowerCase() : ""}`}>
      <div className="panel">
        <header className="topbar">
          <h1 className="app-title">Weather Dashboard</h1>
          <div className="controls">
            <UnitToggle unit={unit} setUnit={(u)=>setUnit(u)} />
          </div>
        </header>

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={() => fetchWeather(city)}
          loading={loading}
        />

        {error && <div className="error">{error}</div>}

        {loading ? (
          <Loader />
        ) : (
          <>
            {current && <CurrentWeather data={current} unit={unit} />}
            {forecast.length > 0 && <ForecastList forecast={forecast} unit={unit} />}
          </>
        )}

        <div className="history-panel">
          <div className="history-header"><FaHistory /> Recent Searches</div>
          <History items={history} onClick={handleHistoryClick} onClear={clearHistory} />
        </div>

        <footer className="footer">Built with React • OpenWeatherMap</footer>
      </div>
    </div>
  );
}

export default App;
