import { useState } from 'react';
import { searchCity, getWeather, getAir } from './api/openMeteo';
import { pm25Level, advice } from './utils/air';
import './App.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus('loading');
    try {
      const cities = await searchCity(query.trim());
      if (cities.length === 0) throw new Error('Город не найден');
      const c = cities[0];
      const [w, a] = await Promise.all([
        getWeather(c.latitude, c.longitude),
        getAir(c.latitude, c.longitude),
      ]);
      setData({ city: c, weather: w.current, air: a.current });
      setStatus('success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  const level = data ? pm25Level(data.air.pm2_5) : null;

  return (
    <main className="app">
      <h1>Чем дышим</h1>
      <form onSubmit={handleSearch}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Алматы" />
        <button type="submit">Найти</button>
      </form>

      {status === 'idle' && <p className="hint">Введите город, чтобы узнать погоду и воздух.</p>}
      {status === 'loading' && <p className="hint">Загрузка…</p>}
      {status === 'error' && <p className="error">{error}</p>}
      {status === 'success' && (
        <section className={`card ${level}`}>
          <h2>
            {data.city.name}
            <span>{data.city.admin1}</span>
          </h2>
          <div className="temp">{Math.round(data.weather.temperature_2m)}°</div>
          <p className="muted">
            Ощущается как {Math.round(data.weather.apparent_temperature)}° · ветер {data.weather.wind_speed_10m} км/ч
          </p>
          <div className="pm">
            <div><small>PM2.5</small><b>{data.air.pm2_5}</b></div>
            <div><small>PM10</small><b>{data.air.pm10}</b></div>
          </div>
          <p className="advice">{advice(level)}</p>
        </section>
      )}
    </main>
  );
}