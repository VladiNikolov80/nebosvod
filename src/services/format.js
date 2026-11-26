const dayFmt = new Intl.DateTimeFormat('bg-BG', { weekday: 'short', day: 'numeric', month: 'short' });
const longFmt = new Intl.DateTimeFormat('bg-BG', { day: 'numeric', month: 'long', year: 'numeric' });

export const fmtTemp = (value, unit = '°C') => {
  if (value == null) return '–';
  return unit === '°' ? `${Math.round(value)}°` : `${Math.round(value)} ${unit}`;
};
export const fmtNum = (value, suffix = '') => (value == null ? '–' : `${value}${suffix}`);
export const fmtDay = (iso) => (iso ? dayFmt.format(new Date(`${iso}T12:00`)) : '–');
export const fmtLongDate = (iso) => (iso ? longFmt.format(new Date(`${iso.slice(0, 10)}T12:00`)) : '–');
export const fmtTime = (iso) => (iso ? iso.slice(11, 16) : '–');
