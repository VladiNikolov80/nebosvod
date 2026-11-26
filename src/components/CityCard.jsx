import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';

/** Карта на населено място от резултатите при търсене. */
export default function CityCard({ city }) {
  const query = new URLSearchParams({
    name: city.name,
    lat: city.latitude,
    lon: city.longitude,
    country: city.country,
    region: city.region,
  });
  return (
    <article className="card city-card">
      <div className="city-card__head">
        <h3>
          <Link to={`/city/${city.id}?${query}`} className="stretched">{city.name}</Link>
        </h3>
        <FavoriteButton city={city} compact />
      </div>
      <p className="muted">{[city.region, city.country].filter(Boolean).join(', ') || 'Няма данни за областта'}</p>
      <dl className="facts">
        <div><dt>Ширина</dt><dd>{city.latitude.toFixed(2)}°</dd></div>
        <div><dt>Дължина</dt><dd>{city.longitude.toFixed(2)}°</dd></div>
        <div><dt>Надм. височина</dt><dd>{city.elevation != null ? `${Math.round(city.elevation)} м` : '–'}</dd></div>
        <div><dt>Население</dt><dd>{city.population ? city.population.toLocaleString('bg-BG') : '–'}</dd></div>
      </dl>
    </article>
  );
}
