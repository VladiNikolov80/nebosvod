import { useState } from 'react';
import { isFavorite, toggleFavorite } from '../services/storage.js';

/** Бутон-звезда за добавяне/премахване на град от любимите (localStorage). */
export default function FavoriteButton({ city, compact = false }) {
  const [fav, setFav] = useState(() => isFavorite(city.id));
  const label = fav ? `Премахни ${city.name} от любимите` : `Добави ${city.name} в любимите`;
  return (
    <button
      type="button"
      className={`fav-btn${fav ? ' fav-btn--on' : ''}${compact ? ' fav-btn--compact' : ''}`}
      aria-pressed={fav}
      aria-label={label}
      title={label}
      onClick={() => setFav(toggleFavorite({
        id: city.id, name: city.name, country: city.country, region: city.region,
        latitude: city.latitude, longitude: city.longitude,
      }))}
    >
      <span aria-hidden="true">{fav ? '★' : '☆'}</span>
      {!compact && <span>{fav ? 'В любими' : 'Добави в любими'}</span>}
    </button>
  );
}
