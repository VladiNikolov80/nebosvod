/** Връзка към страницата с подробна прогноза за даден град. */
export function cityLink(c) {
  const q = new URLSearchParams({ name: c.name, lat: c.latitude, lon: c.longitude, country: c.country ?? '', region: c.region ?? '' });
  return `/city/${c.id}?${q}`;
}
