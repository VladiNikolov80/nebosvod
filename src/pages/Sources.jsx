import PageTitle from '../components/PageTitle.jsx';
import { LITERATURE, TEXT_SOURCES, WEB_SOURCES } from '../data/sources.js';
import { AUDIO, PHOTOS, VIDEO } from '../data/media.js';

export default function Sources() {
  return (
    <>
      <PageTitle kicker="Библиография" title="Литература и източници">
        Списък на книгите, документацията и материалите, използвани при създаването на сайта, както и произходът на всички снимки, видео и звукови записи.
      </PageTitle>

      <div className="sources">
        <section className="card">
          <h2>Използвана литература</h2>
          <ol className="biblio">{LITERATURE.map((l) => <li key={l}>{l}</li>)}</ol>
        </section>

        <section className="card">
          <h2>Интернет източници и документация</h2>
          <ol className="biblio">
            {WEB_SOURCES.map((s) => <li key={s.url}>{s.title}. <a href={s.url} target="_blank" rel="noreferrer">{s.url}</a></li>)}
          </ol>
        </section>

        <section className="card">
          <h2>Източници на текстовата информация</h2>
          <p>Текстовете в енциклопедията са написани от автора въз основа на следните материали:</p>
          <ul className="biblio">
            {TEXT_SOURCES.map((s) => <li key={s.url}>{s.title}. <a href={s.url} target="_blank" rel="noreferrer">{decodeURI(s.url)}</a></li>)}
          </ul>
        </section>

        <section className="card">
          <h2>Източници на снимките, видеото и звука</h2>
          <table className="table">
            <thead><tr><th scope="col">Материал</th><th scope="col">Автор</th><th scope="col">Лиценз</th><th scope="col">Източник</th></tr></thead>
            <tbody>
              {Object.values(PHOTOS).map((p) => (
                <tr key={p.page}><td>Снимка „{p.title}“</td><td>{p.author}</td><td>{p.license}</td><td><a href={p.page} target="_blank" rel="noreferrer">Wikimedia Commons</a></td></tr>
              ))}
              <tr><td>Видео „{VIDEO.title}“</td><td>{VIDEO.author}</td><td>{VIDEO.license}</td><td><a href={VIDEO.page} target="_blank" rel="noreferrer">Wikimedia Commons</a></td></tr>
              {AUDIO.map((a) => (
                <tr key={a.page}><td>Звук „{a.title}“</td><td>{a.author}</td><td>{a.license}</td><td><a href={a.page} target="_blank" rel="noreferrer">Wikimedia Commons</a></td></tr>
              ))}
              <tr><td>Икони за времето и илюстрации (SVG)</td><td>Владислав Николов</td><td>Собствена разработка</td><td>–</td></tr>
              <tr><td>Карти</td><td>Сътрудници на OpenStreetMap; Windy.com</td><td>ODbL; условия на Windy</td><td><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">openstreetmap.org</a></td></tr>
            </tbody>
          </table>
        </section>

        <section className="card">
          <h2>Източник на метеорологичните данни</h2>
          <p>
            Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>, лиценз{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.
            Безплатният достъп до Open-Meteo е предназначен за нетърговска употреба, каквато е настоящият учебен проект.
          </p>
        </section>
      </div>
    </>
  );
}
