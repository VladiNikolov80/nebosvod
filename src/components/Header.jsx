import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../services/AuthContext.jsx';
import { supabase } from '../services/supabase.js';

const navClass = ({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`;

/** Главно меню с падащо подменю и мобилен режим. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label="Небосвод – начална страница">
          <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="24" cy="24" r="13" fill="#f6b73c" />
            <path d="M18 50h30a10 10 0 0 0 0-20 14 14 0 0 0-27-3 11 11 0 0 0-3 23z" fill="#fff" />
          </svg>
          <span>Небосвод</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">Меню</span>
          <span className="nav-toggle__bar" aria-hidden="true" />
        </button>

        <nav
          id="main-nav"
          className={`nav${open ? ' is-open' : ''}`}
          aria-label="Основна навигация"
          onClick={(e) => { if (e.target.closest('a')) setOpen(false); }}
        >
          <ul>
            <li><NavLink to="/" end className={navClass}>Начало</NavLink></li>
            <li className="nav__dropdown">
              <NavLink to="/forecast" className={navClass}>Прогноза <span aria-hidden="true">▾</span></NavLink>
              <ul className="nav__submenu">
                <li><Link to="/forecast">Търсене на град</Link></li>
                <li><Link to="/favorites">Любими градове</Link></li>
              </ul>
            </li>
            <li><NavLink to="/journal" className={navClass}>Дневник</NavLink></li>
            <li><NavLink to="/knowledge" className={navClass}>Енциклопедия</NavLink></li>
            <li><NavLink to="/contacts" className={navClass}>Контакти</NavLink></li>
            <li><NavLink to="/sources" className={navClass}>Източници</NavLink></li>
            <li>
              {user ? (
                <button type="button" className="nav__link nav__auth" onClick={() => supabase.auth.signOut()} title={user.email}>
                  Изход
                </button>
              ) : (
                <NavLink to="/login" className={({ isActive }) => `nav__link nav__auth${isActive ? ' is-active' : ''}`}>Вход</NavLink>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
