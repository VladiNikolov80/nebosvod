import { fmtTime } from '../services/format.js';

/** Линейна SVG диаграма на температурата за следващите 24 часа. */
export default function TempChart({ hours, unit }) {
  const points = hours.filter((h) => h.temperature != null);
  if (points.length < 2) return <p className="muted">Няма почасови данни за диаграмата.</p>;

  const W = 640, H = 220, padX = 36, padTop = 28, padBottom = 34;
  const temps = points.map((p) => p.temperature);
  const min = Math.floor(Math.min(...temps)) - 1;
  const max = Math.ceil(Math.max(...temps)) + 1;
  const x = (i) => padX + (i * (W - padX * 2)) / (points.length - 1);
  const y = (t) => padTop + ((max - t) * (H - padTop - padBottom)) / (max - min);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.temperature).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1)},${H - padBottom} L${x(0)},${H - padBottom} Z`;
  const hi = temps.indexOf(Math.max(...temps));
  const lo = temps.indexOf(Math.min(...temps));

  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Температура за 24 часа: от ${Math.min(...temps)} до ${Math.max(...temps)} ${unit}`}>
        <defs>
          <linearGradient id="tempFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f6b73c" stopOpacity="0.45" />
            <stop offset="1" stopColor="#f6b73c" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <line x1={padX} x2={W - padX} y1={H - padBottom} y2={H - padBottom} className="chart__axis" />
        <path d={area} fill="url(#tempFill)" />
        <path d={line} className="chart__line" />
        {[hi, lo].map((i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(temps[i])} r="4.5" className="chart__dot" />
            <text x={x(i)} y={y(temps[i]) - 10} textAnchor="middle" className="chart__value">
              {Math.round(temps[i])}{unit}
            </text>
          </g>
        ))}
        {points.map((p, i) => (i % 3 === 0 ? (
          <text key={p.time} x={x(i)} y={H - 12} textAnchor="middle" className="chart__label">{fmtTime(p.time)}</text>
        ) : null))}
      </svg>
      <figcaption>Температура през следващите 24 часа (данни: Open-Meteo)</figcaption>
    </figure>
  );
}
