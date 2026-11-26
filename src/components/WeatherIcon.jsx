// Собствени SVG икони за времето (собствена разработка).
const SUN = (
  <g className="wi-sun">
    <circle cx="32" cy="28" r="11" fill="#f6b73c" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line key={a} x1="32" y1="9" x2="32" y2="13" stroke="#f6b73c" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 32 28)`} />
    ))}
  </g>
);
const MOON = <path d="M38 14a14 14 0 1 0 8 24 12 12 0 1 1-8-24z" fill="#f3e6a8" />;
const CLOUD = (fill = '#eef4fb') => (
  <path d="M18 52h28a9 9 0 0 0 0-18 13 13 0 0 0-25-3 10 10 0 0 0-3 21z" fill={fill} stroke="#1d4e89" strokeWidth="2.5" strokeLinejoin="round" />
);
const DROPS = (
  <g stroke="#2f7fd1" strokeWidth="3" strokeLinecap="round">
    <line x1="24" y1="56" x2="21" y2="62" /><line x1="34" y1="56" x2="31" y2="62" /><line x1="44" y1="56" x2="41" y2="62" />
  </g>
);

export default function WeatherIcon({ type = 'cloud', isDay = true, size = 56, label }) {
  let art;
  switch (type) {
    case 'sun': art = isDay ? SUN : MOON; break;
    case 'partly': art = <>{isDay ? SUN : MOON}{CLOUD()}</>; break;
    case 'fog':
      art = <g stroke="#7c8ea3" strokeWidth="3.5" strokeLinecap="round"><line x1="12" y1="24" x2="52" y2="24" /><line x1="8" y1="34" x2="48" y2="34" /><line x1="14" y1="44" x2="54" y2="44" /></g>;
      break;
    case 'drizzle':
    case 'rain': art = <g transform="translate(0 -6)">{CLOUD('#d9e6f4')}{DROPS}</g>; break;
    case 'snow':
      art = <g transform="translate(0 -6)">{CLOUD()}<g fill="#7fb3e6"><circle cx="24" cy="59" r="2.6" /><circle cx="34" cy="62" r="2.6" /><circle cx="44" cy="59" r="2.6" /></g></g>;
      break;
    case 'storm':
      art = <g transform="translate(0 -6)">{CLOUD('#c7d3e2')}<path d="M34 50l-7 10h6l-4 9 11-13h-6l4-6z" fill="#f6b73c" /></g>;
      break;
    default: art = CLOUD();
  }
  return (
    <svg className="weather-icon" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={label}>
      {art}
    </svg>
  );
}
