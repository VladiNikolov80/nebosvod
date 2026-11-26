import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import WeatherIcon from '../components/WeatherIcon.jsx';
import PhotoFigure from '../components/PhotoFigure.jsx';
import { getForecast } from '../services/weatherApi.js';
import { describeCode } from '../services/weatherCodes.js';
import { getFavorites, getUnit } from '../services/storage.js';
import { fmtTemp } from '../services/format.js';
import { PHOTOS } from '../data/media.js';
import { cityLink } from '../services/links.js';
import { useAuth } from '../services/AuthContext.jsx';

const DEFAULT_CITIES = [
  { id: 726050, name: 'Варна', country: 'България', region: 'Област Варна', latitude: 43.21667, longitude: 27.91667 },
  { id: 727011, name: 'София', country: 'България', region: 'София-град', latitude: 42.69751, longitude: 23.32415 },
  { id: 728193, name: 'Пловдив', country: 'България', region: 'Област Пловдив', latitude: 42.15, longitude: 24.75 },
];

export default function Home() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id;
  const favorites = getFavorites(); // списъкът на текущия профил (или „гост“)
  const cities = (favorites.length ? favorites : DEFAULT_CITIES).slice(0, 3);
  const [state, setState] = useState({ status: 'loading', data: [] });

  const load = useCallback(async () => {
    setState({ status: 'loading', data: [] });
    try {
      const unit = getUnit();
      const data = await Promise.all(cities.map(async (c) => ({ city: c, forecast: await getForecast(c.latitude, c.longitude, unit) })));
      setState({ status: 'ok', data });
    } catch (e) {
      setState({ status: 'error', error: e.message, data: [] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // Изчакваме Supabase да възстанови сесията, за да не се покажат за миг чужди/гост любими.
  useEffect(() => { if (!authLoading) load(); }, [load, authLoading]);

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="page-title__kicker">Метеорологичен портал</p>
          <h1>Небосвод – времето, обяснено ясно</h1>
          <p className="hero__lead">
            Проверете текущото време и седемдневната прогноза за всяко населено място по света,
            запазете любимите си градове и водете собствен дневник на метеорологичните наблюдения.
          </p>
          <SearchBar onSearch={(q) => navigate(`/forecast?q=${encodeURIComponent(q)}`)} />
        </div>
        <div className="hero__art" aria-hidden="true">
          <svg viewBox="0 0 320 240">
            <circle className="hero-sun" cx="210" cy="80" r="46" fill="#f6b73c" />
            <g className="hero-cloud hero-cloud--back"><path d="M70 150h120a30 30 0 0 0 0-60 45 45 0 0 0-85-10 34 34 0 0 0-35 70z" fill="#ffffff" opacity="0.75" /></g>
            <g className="hero-cloud"><path d="M120 200h130a28 28 0 0 0 0-56 42 42 0 0 0-80-8 30 30 0 0 0-50 64z" fill="#ffffff" /></g>
          </svg>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>{favorites.length ? 'Вашите любими градове' : 'Времето в големите градове'}</h2>
          <Link to="/favorites" className="link-arrow">Всички любими</Link>
        </div>
        {state.status === 'loading' && <StatusMessage type="loading" title="Зареждане на текущото време…" />}
        {state.status === 'error' && (
          <StatusMessage type="error" title="Неуспешно зареждане на времето" onRetry={load}>{state.error}</StatusMessage>
        )}
        {state.status === 'ok' && (
          <div className="grid grid--3">
            {state.data.map(({ city, forecast }) => {
              const d = describeCode(forecast.current.code);
              return (
                <Link key={city.id} to={cityLink(city)} className="card now-card">
                  <WeatherIcon type={d.icon} isDay={forecast.current.isDay} size={64} label={d.label} />
                  <div>
                    <h3>{city.name}</h3>
                    <p className="now-card__temp">{fmtTemp(forecast.current.temperature, forecast.tempUnit)}</p>
                    <p className="muted">{d.label}, вятър {forecast.current.wind ?? '–'} км/ч</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="section split">
        <PhotoFigure photo={PHOTOS.clouds} className="photo--tilt" />
        <div className="prose">
          <h2>Какво предлага сайтът</h2>
          <p>
            <span className="dropcap">Н</span>ебосвод събира на едно място актуална метеорологична информация и
            кратка енциклопедия за атмосферните явления. Данните за времето се получават в реално време от
            отворения програмен интерфейс <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>,
            който обединява модели на национални метеорологични служби.
          </p>
          <ul className="checklist">
            <li><strong>Прогноза</strong> – търсене на град, текущо време и прогноза за седем дни.</li>
            <li><strong>Любими</strong> – запазени градове, които остават и след затваряне на браузъра.</li>
            <li><strong>Дневник</strong> – собствени наблюдения, записвани в облачна база данни.</li>
            <li><strong>Енциклопедия</strong> – облаци, мълнии, дъга и мъгла със снимки, видео и звук.</li>
          </ul>
          <Link to="/knowledge" className="btn btn--ghost">Към енциклопедията</Link>
        </div>
      </section>
    </>
  );
}
