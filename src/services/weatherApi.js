// Модул за достъп до Open-Meteo REST API.
// Цялата HTTP логика е тук, а компонентите само извикват функциите.

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

async function getJson(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('Няма връзка със сървъра. Проверете интернет връзката си.');
  }
  if (!response.ok) {
    throw new Error(`Заявката е неуспешна (HTTP ${response.status}).`);
  }
  return response.json();
}

/** Търсене на населено място по име (Geocoding API). */
export async function searchCities(name, language = 'bg') {
  const params = new URLSearchParams({ name, count: '10', language, format: 'json' });
  const data = await getJson(`${GEO_URL}?${params}`);
  // При липса на резултати API не връща поле results.
  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name ?? 'Без име',
    country: r.country ?? '',
    countryCode: r.country_code ?? '',
    region: r.admin1 ?? '',
    latitude: r.latitude,
    longitude: r.longitude,
    population: r.population ?? null,
    elevation: r.elevation ?? null,
  }));
}

/**
 * Намира един град по име и (по желание) държава – използва се при регистрация.
 * Държавата може да е име на български/английски („България“, „Bulgaria“) или код („BG“).
 * Връща null, ако няма съвпадение.
 */
export async function findCity(name, country = '') {
  const results = await searchCities(name.trim());
  const c = country.trim().toLowerCase();
  if (!c) return results[0] ?? null;
  const matches = (r) => r.countryCode.toLowerCase() === c
    || r.country.toLowerCase() === c
    || r.country.toLowerCase().startsWith(c);
  const hit = results.find(matches);
  if (hit) return hit;
  // Държавата може да е написана на английски – сравняваме с английските имена.
  const english = await searchCities(name.trim(), 'en');
  const enHit = english.find(matches);
  if (!enHit) return null;
  return results.find((r) => r.id === enHit.id) ?? enHit;
}

/** Текущо време, почасова и седемдневна прогноза за координати. */
export async function getForecast(latitude, longitude, unit = 'C') {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,is_day',
    hourly: 'temperature_2m,precipitation_probability',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset',
    forecast_days: '7',
    forecast_hours: '24',
    timezone: 'auto',
  });
  if (unit === 'F') params.set('temperature_unit', 'fahrenheit');
  const data = await getJson(`${FORECAST_URL}?${params}`);
  return normalizeForecast(data);
}

/** Преобразува JSON отговора в удобна структура и пази от липсващи полета. */
function normalizeForecast(data) {
  const current = data.current ?? {};
  const daily = data.daily ?? {};
  const hourly = data.hourly ?? {};
  const units = data.current_units ?? {};
  const days = (daily.time ?? []).map((date, i) => ({
    date,
    code: daily.weather_code?.[i] ?? null,
    max: daily.temperature_2m_max?.[i] ?? null,
    min: daily.temperature_2m_min?.[i] ?? null,
    precipitation: daily.precipitation_sum?.[i] ?? null,
    sunrise: daily.sunrise?.[i] ?? null,
    sunset: daily.sunset?.[i] ?? null,
  }));
  const hours = (hourly.time ?? []).map((time, i) => ({
    time,
    temperature: hourly.temperature_2m?.[i] ?? null,
    rainChance: hourly.precipitation_probability?.[i] ?? null,
  }));
  return {
    timezone: data.timezone ?? '',
    elevation: data.elevation ?? null,
    tempUnit: units.temperature_2m ?? '°C',
    current: {
      time: current.time ?? null,
      temperature: current.temperature_2m ?? null,
      feelsLike: current.apparent_temperature ?? null,
      humidity: current.relative_humidity_2m ?? null,
      wind: current.wind_speed_10m ?? null,
      pressure: current.pressure_msl ?? null,
      code: current.weather_code ?? null,
      isDay: current.is_day !== 0,
    },
    days,
    hours,
  };
}
