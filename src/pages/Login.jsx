import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import { isSupabaseConfigured, supabase } from '../services/supabase.js';
import { useAuth } from '../services/AuthContext.jsx';
import { translateError } from '../services/errors.js';
import { findCity } from '../services/weatherApi.js';

export default function Login() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || password.length < 8) {
      setMessage({ type: 'error', text: 'Въведете валиден имейл и парола с поне 8 знака.' });
      return;
    }
    setBusy(true);
    setMessage(null);

    // При регистрация: ако е въведен град, намираме го (по желание и в посочената държава).
    let homeCity = null;
    if (mode === 'signup' && city.trim()) {
      try {
        homeCity = await findCity(city, country);
      } catch (e) {
        setBusy(false);
        setMessage({ type: 'error', text: e.message });
        return;
      }
      if (!homeCity) {
        setBusy(false);
        const where = country.trim() ? ` в „${country.trim()}“` : '';
        setMessage({ type: 'error', text: `Не намерихме град „${city.trim()}“${where}. Проверете името или оставете полето празно.` });
        return;
      }
    }

    let result;
    try {
      result = mode === 'signin'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
          email,
          password,
          // Градът се пази и в профила (user_metadata), за да се добави в любими и на друго устройство.
          options: { data: { country: homeCity?.country || country.trim() || null, home_city: homeCity } },
        });
    } catch (e) {
      result = { error: e };
    }
    setBusy(false);
    const { data, error } = result;
    if (error) {
      setMessage({ type: 'error', text: translateError(error) });
    } else if (mode === 'signup' && data?.user?.identities?.length === 0) {
      // Supabase не връща грешка за вече регистриран имейл, а празен списък identities.
      setMessage({ type: 'error', text: 'Вече има профил с този имейл. Изберете „Вече имам профил“.' });
    } else {
      // Градът от профила се добавя в любими от AuthContext (syncHomeCity) – веднага щом има сесия.
      if (mode === 'signup' && !data?.session) {
        setMessage({ type: 'success', text: 'Регистрацията е успешна. Проверете пощата си и отворете линка за потвърждение, след това влезте.' });
      } else {
        navigate('/');
      }
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <>
        <PageTitle kicker="Профил" title="Вход" />
        <p className="status status--empty">Входът изисква свързан проект в Supabase (вижте README.md).</p>
      </>
    );
  }

  if (user) {
    return (
      <>
        <PageTitle kicker="Профил" title="Вие сте влезли">Влезли сте като {user.email}.</PageTitle>
        <Link to="/journal" className="btn btn--primary">Към дневника</Link>
      </>
    );
  }

  return (
    <>
      <PageTitle kicker="Профил" title={mode === 'signin' ? 'Вход' : 'Регистрация'}>
        Профилът е нужен само за добавяне и редактиране на записи в дневника на наблюденията.
      </PageTitle>
      <form className="card form form--narrow" onSubmit={handleSubmit} noValidate>
        <label className="field"><span>Имейл</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
        <label className="field"><span>Парола (поне 8 знака)</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} /></label>
        {mode === 'signup' && (
          <>
            <label className="field"><span>Град (по желание)</span><input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Например: Варна" autoComplete="address-level2" maxLength={80} /></label>
            <label className="field"><span>Държава (по желание)</span><input type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Например: България" autoComplete="country-name" maxLength={60} /></label>
            <p className="muted">Ако въведете град, той ще бъде добавен автоматично в любимите и ще се показва на първо място.</p>
          </>
        )}
        {message && <p className={`status status--${message.type}`} role="alert">{message.text}</p>}
        <div className="form__actions">
          <button type="submit" className="btn btn--primary" disabled={busy}>{busy ? 'Моля, изчакайте…' : mode === 'signin' ? 'Вход' : 'Регистрация'}</button>
          <button type="button" className="btn btn--ghost" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setMessage(null); }}>
            {mode === 'signin' ? 'Нямам профил' : 'Вече имам профил'}
          </button>
        </div>
      </form>
    </>
  );
}
