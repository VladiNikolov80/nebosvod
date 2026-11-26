import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import WeatherIcon from '../components/WeatherIcon.jsx';
import { getFavorites, getUnit, removeFavorite } from '../services/storage.js';
import { getForecast } from '../services/weatherApi.js';
import { describeCode } from '../services/weatherCodes.js';
import { fmtTemp } from '../services/format.js';
import { cityLink } from '../services/links.js';
import { useAuth } from '../services/AuthContext.jsx';

export default function Favorites() {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id;
  const [cities, setCities] = useState(getFavorites);
  const [weather, setWeather] = useState({});
  const [status, setStatus] = useState('loading');

  const load = useCallback(async () => {
    const list = getFavorites();
    if (!list.length) { setStatus('ok'); return; }
    setStatus('loading');
    const unit = getUnit();
    // allSettled: един неуспешен град не спира показването на останалите
    const results = await Promise.allSettled(list.map((c) => getForecast(c.latitude, c.longitude, unit)));
    const map = {};
    results.forEach((r, i) => { map[list[i].id] = r.status === 'fulfilled' ? r.value : null; });
    setWeather(map);
    setStatus(results.every((r) => r.status === 'rejected') ? 'error' : 'ok');
    // userId: при вход/изход се зарежда списъкът на другия профил
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  useEffect(() => {
    if (authLoading) return;
    setCities(getFavorites());
    load();
  }, [load, authLoading]);

  function remove(id) {
    removeFavorite(id);
    setCities(getFavorites());
  }

  return (
    <>
      <PageTitle kicker="Лични настройки" title="Любими градове">
        Списъкът се пази локално в браузъра (localStorage) – отделно за всеки профил – и се възстановява при следващо посещение.
      </PageTitle>

      {cities.length === 0 && (
        <StatusMessage type="empty" title="Все още нямате любими градове">
          Отворете прогнозата за някое място и натиснете „Добави в любими“. <Link to="/forecast">Към търсенето</Link>
        </StatusMessage>
      )}
      {cities.length > 0 && status === 'loading' && <StatusMessage type="loading" title="Зареждане на времето за любимите градове…" />}
      {cities.length > 0 && status === 'error' && (
        <StatusMessage type="error" title="Времето не може да бъде заредено" onRetry={load}>Проверете интернет връзката.</StatusMessage>
      )}
      {cities.length > 0 && status === 'ok' && (
        <ul className="fav-list">
          {cities.map((c) => {
            const f = weather[c.id];
            const d = f ? describeCode(f.current.code) : null;
            return (
              <li key={c.id} className="card fav-item">
                {d ? <WeatherIcon type={d.icon} isDay={f.current.isDay} size={52} label={d.label} /> : <span className="fav-item__na">–</span>}
                <div className="fav-item__body">
                  <h3><Link to={cityLink(c)}>{c.name}</Link>{c.home && <span className="badge">Моят град</span>}</h3>
                  <p className="muted">{[c.region, c.country].filter(Boolean).join(', ')}</p>
                </div>
                <p className="fav-item__temp">{f ? fmtTemp(f.current.temperature, f.tempUnit) : 'няма данни'}</p>
                <button type="button" className="btn btn--danger-ghost" onClick={() => remove(c.id)} aria-label={`Премахни ${c.name}`}>
                  Премахни
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
