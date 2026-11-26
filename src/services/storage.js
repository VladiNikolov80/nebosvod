// Локално съхранение (localStorage) на любими градове и предпочитана мерна единица.
// Тук не се пазят пароли или други чувствителни данни.
// Всеки профил има собствен списък с любими; без вход се ползва общ списък „гост“.

const FAV_KEY = 'nebosvod.favorites';
const UNIT_KEY = 'nebosvod.unit';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* браузърът може да забранява съхранението – приложението продължава да работи */
  }
}

let currentUserId = null;

/** Задава чий списък с любими се използва (извиква се от AuthContext при вход/изход). */
export function setStorageUser(userId) {
  currentUserId = userId ?? null;
}

const favKey = () => (currentUserId ? `${FAV_KEY}:${currentUserId}` : FAV_KEY);

/** Любимите градове; градът от регистрацията (home: true) винаги е първи. */
export function getFavorites() {
  const list = read(favKey(), []);
  return [...list.filter((c) => c.home), ...list.filter((c) => !c.home)];
}

/**
 * Записва града от регистрацията като любим и го маркира като „Моят град“.
 * Ако вече е в любими, само го маркира. Предишният „Моят град“ губи маркировката.
 */
export function setHomeCity(city) {
  const others = read(favKey(), []).filter((c) => c.id !== city.id).map(({ home: _home, ...c }) => c);
  const home = {
    id: city.id, name: city.name, country: city.country ?? '', region: city.region ?? '',
    latitude: city.latitude, longitude: city.longitude, home: true,
  };
  write(favKey(), [home, ...others]);
}
export const isFavorite = (id) => getFavorites().some((c) => c.id === id);

export function toggleFavorite(city) {
  const list = getFavorites();
  const exists = list.some((c) => c.id === city.id);
  const next = exists ? list.filter((c) => c.id !== city.id) : [...list, city];
  write(favKey(), next);
  return !exists;
}

export function removeFavorite(id) {
  write(favKey(), getFavorites().filter((c) => c.id !== id));
}

const HOME_SYNC_KEY = 'nebosvod.homeSynced';  // + ':' + id на потребителя

/**
 * При вход на друго устройство/браузър добавя града от профила в любими – само веднъж,
 * за да не се връща отново, ако потребителят сам го е премахнал.
 */
export function syncHomeCity(user) {
  const city = user?.user_metadata?.home_city;
  if (!city?.id) return;
  const key = `${HOME_SYNC_KEY}:${user.id}`;
  if (read(key, null) === city.id) return;
  setStorageUser(user.id);
  setHomeCity(city);
  write(key, city.id);
}

export const getUnit = () => read(UNIT_KEY, 'C');
export const setUnit = (unit) => write(UNIT_KEY, unit);
