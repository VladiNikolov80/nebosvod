import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage.jsx';
import WeatherIcon from '../components/WeatherIcon.jsx';
import FavoriteButton from '../components/FavoriteButton.jsx';
import TempChart from '../components/TempChart.jsx';
import MapFrame from '../components/MapFrame.jsx';
import { getForecast } from '../services/weatherApi.js';
import { describeCode } from '../services/weatherCodes.js';
import { getUnit, setUnit as saveUnit } from '../services/storage.js';
import { fmtDay, fmtNum, fmtTemp, fmtTime } from '../services/format.js';

export default function CityDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const lat = Number(params.get('lat'));
  const lon = Number(params.get('lon'));
  const city = {
    id: Number(id),
    name: params.get('name') || 'Неизвестно място',
    country: params.get('country') || '',
    region: params.get('region') || '',
    latitude: lat,
    longitude: lon,
  };
  const validCoords = Number.isFinite(lat) && Number.isFinite(lon) && params.has('lat');

  const [unit, setUnit] = useState(getUnit);
  const [state, setState] = useState({ status: 'loading' });

  const load = useCallback(async () => {
    if (!validCoords) return;
    setState({ status: 'loading' });
    try {
      setState({ status: 'ok', data: await getForecast(lat, lon, unit) });
    } catch (e) {
      setState({ status: 'error', error: e.message });
    }
  }, [lat, lon, unit, validCoords]);

  useEffect(() => { load(); }, [load]);

  function changeUnit(u) {
    setUnit(u);
    saveUnit(u);
  }

  if (!validCoords) {
    return <StatusMessage type="error" title="Липсват координати за това място">Върнете се към търсенето и изберете населено място отново.</StatusMessage>;
  }

  const data = state.data;
  const now = data ? describeCode(data.current.code) : null;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Път">
        <button type="button" className="link-back" onClick={() => navigate(-1)}>← Назад</button>
        <span aria-hidden="true">/</span>
        <Link to="/forecast">Прогноза</Link>
        <span aria-hidden="true">/</span>
        <span>{city.name}</span>
      </nav>

      <header className="detail-head">
        <div>
          <p className="page-title__kicker">{[city.region, city.country].filter(Boolean).join(', ')}</p>
          <h1 className="detail-head__title">{city.name}</h1>
        </div>
        <div className="detail-head__actions">
          <div className="segmented" role="group" aria-label="Мерна единица за температура">
            <button type="button" aria-pressed={unit === 'C'} onClick={() => changeUnit('C')}>°C</button>
            <button type="button" aria-pressed={unit === 'F'} onClick={() => changeUnit('F')}>°F</button>
          </div>
          <FavoriteButton city={city} />
        </div>
      </header>

      {state.status === 'loading' && <StatusMessage type="loading" title="Зареждане на прогнозата…" />}
      {state.status === 'error' && <StatusMessage type="error" title="Прогнозата не може да бъде заредена" onRetry={load}>{state.error}</StatusMessage>}

      {state.status === 'ok' && (
        <>
          <section className="now-panel">
            <div className="now-panel__main">
              <WeatherIcon type={now.icon} isDay={data.current.isDay} size={110} label={now.label} />
              <div>
                <p className="now-panel__temp">{fmtTemp(data.current.temperature, data.tempUnit)}</p>
                <p className="now-panel__desc">{now.label}</p>
                <p className="muted">Усеща се като {fmtTemp(data.current.feelsLike, data.tempUnit)} · актуализация {fmtTime(data.current.time)} ч.</p>
              </div>
            </div>
            <dl className="facts facts--panel">
              <div><dt>Влажност</dt><dd>{fmtNum(data.current.humidity, ' %')}</dd></div>
              <div><dt>Вятър</dt><dd>{fmtNum(data.current.wind, ' км/ч')}</dd></div>
              <div><dt>Атм. налягане</dt><dd>{fmtNum(data.current.pressure != null ? Math.round(data.current.pressure) : null, ' hPa')}</dd></div>
              <div><dt>Изгрев / залез</dt><dd>{fmtTime(data.days[0]?.sunrise)} / {fmtTime(data.days[0]?.sunset)}</dd></div>
            </dl>
          </section>

          <section className="section">
            <h2>Прогноза за 7 дни</h2>
            <ol className="days">
              {data.days.map((d) => {
                const w = describeCode(d.code);
                return (
                  <li key={d.date} className="day">
                    <p className="day__name">{fmtDay(d.date)}</p>
                    <WeatherIcon type={w.icon} size={48} label={w.label} />
                    <p className="day__desc">{w.label}</p>
                    <p className="day__temps"><strong>{fmtTemp(d.max, '°')}</strong> <span>{fmtTemp(d.min, '°')}</span></p>
                    <p className="day__rain">{fmtNum(d.precipitation, ' мм')}</p>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="section split split--wide">
            <div className="card"><TempChart hours={data.hours} unit={data.tempUnit} /></div>
            <MapFrame latitude={lat} longitude={lon} title={`Карта на ${city.name}`} />
          </section>
        </>
      )}
    </>
  );
}
