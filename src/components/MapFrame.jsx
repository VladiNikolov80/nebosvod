/** Вградена карта от OpenStreetMap чрез рамка (iframe). */
export default function MapFrame({ latitude, longitude, title, zoom = 0.08 }) {
  const bbox = [longitude - zoom, latitude - zoom / 1.6, longitude + zoom, latitude + zoom / 1.6].map((n) => n.toFixed(4)).join(',');
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;
  return (
    <figure className="map-frame">
      <iframe title={title} src={src} loading="lazy" referrerPolicy="no-referrer" />
      <figcaption>
        Карта: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">сътрудниците на OpenStreetMap</a>
      </figcaption>
    </figure>
  );
}
