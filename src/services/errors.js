// Превод на грешките от Supabase (Auth и Data API) и от мрежата на български.
// Supabase връща съобщения на английски, затова те никога не се показват директно.

// Грешки от Supabase Auth (поле error.code)
const AUTH_CODES = {
  email_address_invalid: 'Този имейл адрес не се приема. Използвайте истински имейл.',
  email_address_not_authorized: 'На този адрес не може да се изпрати имейл за потвърждение. Използвайте друг имейл.',
  invalid_credentials: 'Грешен имейл или парола.',
  email_not_confirmed: 'Имейлът още не е потвърден. Отворете линка в писмото, което получихте.',
  user_already_exists: 'Вече има профил с този имейл. Изберете „Вече имам профил“.',
  email_exists: 'Вече има профил с този имейл. Изберете „Вече имам профил“.',
  weak_password: 'Паролата е твърде слаба. Изберете по-дълга и по-сложна парола.',
  same_password: 'Новата парола трябва да е различна от старата.',
  over_email_send_rate_limit: 'Изпратени са твърде много имейли. Опитайте отново след около час.',
  over_request_rate_limit: 'Твърде много опити. Изчакайте няколко минути и опитайте отново.',
  signup_disabled: 'Регистрацията на нови профили е изключена.',
  user_banned: 'Този профил е блокиран.',
  session_expired: 'Сесията изтече. Влезте отново.',
  session_not_found: 'Сесията изтече. Влезте отново.',
  validation_failed: 'Въведените данни не са валидни.',
};

// Грешки от базата данни / Data API (поле error.code)
const DB_CODES = {
  42501: 'Нямате права за това действие. Влезте в профила си.',
  23514: 'Данните не отговарят на изискванията (проверете полетата).',
  23505: 'Такъв запис вече съществува.',
  23502: 'Липсва задължително поле.',
  '22P02': 'Невалиден формат на данните.',
  PGRST116: 'Записът не е намерен.',
  PGRST301: 'Сесията изтече. Влезте отново.',
  PGRST303: 'Сесията изтече. Влезте отново.',
};

// Резервни проверки по текста, ако няма код
const PATTERNS = [
  [/failed to fetch|networkerror|load failed|network request failed/i, 'Няма връзка със сървъра. Проверете интернет връзката си.'],
  [/invalid login credentials/i, AUTH_CODES.invalid_credentials],
  [/email not confirmed/i, AUTH_CODES.email_not_confirmed],
  [/already registered|already exists/i, AUTH_CODES.user_already_exists],
  [/email address .* is invalid|invalid email/i, AUTH_CODES.email_address_invalid],
  [/password should be|password is too weak/i, AUTH_CODES.weak_password],
  [/rate limit|too many requests/i, AUTH_CODES.over_request_rate_limit],
  [/row-level security|permission denied/i, DB_CODES[42501]],
  [/jwt expired/i, DB_CODES.PGRST301],
];

/** Връща разбираемо съобщение на български за грешка от Supabase или мрежата. */
export function translateError(error) {
  if (!error) return 'Възникна неочаквана грешка.';
  const code = error.code != null ? String(error.code) : '';
  if (AUTH_CODES[code]) return AUTH_CODES[code];
  if (DB_CODES[code]) return DB_CODES[code];
  const text = String(error.message ?? error);
  for (const [re, msg] of PATTERNS) if (re.test(text)) return msg;
  if (error.status >= 500) return 'Сървърът временно не отговаря. Опитайте отново по-късно.';
  return 'Възникна неочаквана грешка. Опитайте отново.';
}

/** Хвърля грешка с български текст (за услугите към Data API). */
export function throwTranslated(error) {
  throw new Error(translateError(error));
}
