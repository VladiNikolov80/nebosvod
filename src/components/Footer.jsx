import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__brand">Небосвод</p>
          <p>Курсов проект по уеб програмиране, ВСУ „Черноризец Храбър“.<br />Автор: Владислав Николаев Николов, ф. № 233010014.</p>
        </div>
        <div>
          <p className="site-footer__title">Бързи връзки</p>
          <ul>
            <li><Link to="/forecast">Прогноза</Link></li>
            <li><Link to="/journal">Дневник на наблюденията</Link></li>
            <li><Link to="/sources">Литература и източници</Link></li>
          </ul>
        </div>
        <div>
          <p className="site-footer__title">Данни</p>
          <p>
            Метеорологични данни: <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a> (CC BY 4.0).<br />
            База данни: <a href="https://supabase.com/" target="_blank" rel="noreferrer">Supabase</a>.<br />
            Снимки: <a href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">Wikimedia Commons</a>.
          </p>
        </div>
      </div>
      <p className="site-footer__copy">© 2026 Владислав Николов. Учебен проект с нетърговска цел.</p>
    </footer>
  );
}
