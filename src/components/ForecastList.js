import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function ForecastList({ forecast, unit }) {
  const labels = forecast.map(f => f.date);
  const tempsAvg = forecast.map(f => Math.round(f.temp));

  const data = {
    labels,
    datasets: [
      {
        label: `Temperature (${unit === "metric" ? "°C" : "°F"})`,
        data: tempsAvg,
        tension: 0.4,
        fill: false,
        borderWidth: 2,
      }
    ]
  };

  return (
    <div className="forecast-section">
      <div className="forecast-cards">
        {forecast.map((f) => (
          <div className="forecast-card" key={f.date}>
            <div className="date">{new Date(f.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</div>
            <img src={`https://openweathermap.org/img/wn/${f.icon}@2x.png`} alt={f.desc} />
            <div className="f-temp">{Math.round(f.temp)}°</div>
            <div className="f-desc" style={{textTransform:"capitalize"}}>{f.desc}</div>
          </div>
        ))}
      </div>

      <div className="chart-wrap">
        <Line data={data} />
      </div>
    </div>
  );
}
