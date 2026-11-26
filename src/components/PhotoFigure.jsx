import { useState } from 'react';

/** Снимка с надпис и посочен източник. При неуспешно зареждане показва заместител. */
export default function PhotoFigure({ photo, filter = 'none', className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`photo ${className}`}>
      <div className="photo__frame">
        {failed ? (
          <div className="photo__fallback" role="img" aria-label={photo.alt}>
            <span>{photo.title}</span>
            <small>Снимката не може да се зареди в момента.</small>
          </div>
        ) : (
          <img src={photo.src} alt={photo.alt} loading="lazy" style={{ filter }} onError={() => setFailed(true)} />
        )}
      </div>
      <figcaption>
        <strong>{photo.title}</strong>
        <span>
          Източник: <a href={photo.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>, автор {photo.author}, {photo.license}
        </span>
      </figcaption>
    </figure>
  );
}
