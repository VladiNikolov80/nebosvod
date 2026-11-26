import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import PhotoFigure from '../components/PhotoFigure.jsx';
import { AUDIO, PHOTOS, VIDEO } from '../data/media.js';

const FILTERS = {
  none: 'Оригинал',
  'grayscale(1)': 'Черно-бяло',
  'sepia(0.8)': 'Сепия',
  'contrast(1.35) saturate(1.4)': 'Наситени цветове',
  'blur(2px) brightness(1.1)': 'Мек фокус',
};

const ARTICLES = [
  {
    id: 'oblaci',
    photo: PHOTOS.clouds,
    title: 'Облаци',
    text: [
      'Облакът е видима съвкупност от много малки водни капчици или ледени кристали, които се задържат във въздуха. Те се образуват, когато влажен въздух се издига, разширява се и изстива до точката на оросяване.',
      'Световната метеорологична организация разделя облаците на десет основни рода, групирани в три етажа – ниски, средни и високи. Купестите облаци (Cumulus) са типични за слънчевите летни следобеди, а купесто-дъждовните (Cumulonimbus) носят гръмотевични бури.',
    ],
  },
  {
    id: 'mylnii',
    photo: PHOTOS.lightning,
    title: 'Мълнии и гръмотевици',
    text: [
      'Мълнията е мощен електрически разряд между облак и земята или вътре в самия облак. Въздухът в канала на разряда се нагрява за части от секундата до около 30 000 °C и рязко се разширява – така се поражда звукът на гръмотевицата.',
      'Светлината достига до нас почти мигновено, а звукът изминава около един километър за три секунди. Затова броят на секундите между светкавицата и гърма, разделен на три, дава приблизителното разстояние до бурята в километри.',
    ],
  },
  {
    id: 'dyga',
    photo: PHOTOS.rainbow,
    title: 'Дъга',
    text: [
      'Дъгата възниква, когато слънчевите лъчи се пречупват, отразяват и разлагат на цветове в дъждовните капки. Наблюдателят винаги я вижда с гръб към Слънцето.',
      'Основната дъга има ъглов радиус около 42°, като червеният цвят е от външната страна, а виолетовият – от вътрешната. Понякога над нея се появява по-бледа вторична дъга с обратен ред на цветовете.',
    ],
  },
  {
    id: 'mygla',
    photo: PHOTOS.fog,
    title: 'Мъгла',
    text: [
      'Мъглата е облак, който се намира непосредствено до земната повърхност. В метеорологията за мъгла се говори, когато хоризонталната видимост е под един километър.',
      'Най-често се образува при ясни и тихи нощи, когато земята бързо изстива и охлажда приземния въздух. Затова мъглите са чести през есента в низините и край реките.',
    ],
  },
  {
    id: 'snyag',
    photo: PHOTOS.snow,
    title: 'Сняг',
    text: [
      'Снежинките се образуват в облаците от ледени кристали, които растат за сметка на водните пари. Повечето от тях имат шестоъгълна симетрия, но условията на температура и влажност правят всяка снежинка различна.',
      'Пресният сняг съдържа много въздух и е добър топлоизолатор – затова под снежната покривка почвата и растенията са защитени от силните студове.',
    ],
  },
];

export default function Knowledge() {
  const [filter, setFilter] = useState('none');

  return (
    <>
      <PageTitle kicker="Енциклопедия на времето" title="Атмосферни явления">
        Кратко и разбираемо описание на най-често наблюдаваните явления, придружено от снимки, видео и звукови записи.
      </PageTitle>

      <nav className="toc card" aria-label="Съдържание на страницата">
        <p className="toc__title">Съдържание</p>
        <ol>
          {ARTICLES.map((a) => <li key={a.id}><a href={`#/knowledge`} onClick={(e) => { e.preventDefault(); document.getElementById(a.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{a.title}</a></li>)}
          <li><a href="#/knowledge" onClick={(e) => { e.preventDefault(); document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' }); }}>Видео и звук</a></li>
          <li><a href="#/knowledge" onClick={(e) => { e.preventDefault(); document.getElementById('vyatyr')?.scrollIntoView({ behavior: 'smooth' }); }}>Карта на вятъра</a></li>
        </ol>
      </nav>

      <div className="filter-bar" role="group" aria-label="Ефект върху снимките">
        <span>Ефект върху снимките:</span>
        {Object.entries(FILTERS).map(([value, label]) => (
          <button key={value} type="button" className="chip" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
        ))}
      </div>

      {ARTICLES.map((a, i) => (
        <section key={a.id} id={a.id} className={`section split article${i % 2 ? ' split--reverse' : ''}`}>
          <PhotoFigure photo={a.photo} filter={filter} className="photo--zoom" />
          <div className="prose">
            <h2>{a.title}</h2>
            {a.text.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </section>
      ))}

      <section id="media" className="section">
        <h2>Видео и звук</h2>
        <div className="split split--wide">
          <figure className="media card">
            <video controls preload="metadata" width="100%" aria-describedby="video-cap">
              <source src={VIDEO.webm} type="video/webm" />
              <source src={VIDEO.mov} type="video/quicktime" />
              <source src={VIDEO.ogv} type="video/ogg" />
              Вашият браузър не поддържа вградено видео.
            </video>
            <figcaption id="video-cap">
              <strong>{VIDEO.title}</strong>
              <span>Източник: <a href={VIDEO.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>, автор {VIDEO.author}, {VIDEO.license}</span>
            </figcaption>
          </figure>
          <div className="audio-list">
            {AUDIO.map((a) => (
              <figure key={a.title} className="media card">
                <figcaption>
                  <strong>{a.title}</strong>
                  <span>Източник: <a href={a.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>, автор {a.author}, {a.license}</span>
                </figcaption>
                <audio controls preload="none">
                  <source src={a.mp3} type="audio/mpeg" />
                  <source src={a.ogg} type="audio/ogg" />
                  Вашият браузър не поддържа вграден звук.
                </audio>
              </figure>
            ))}
            <p className="muted">Пуснете записа на гръмотевицата и опитайте правилото „секунди ÷ 3 = километри“ от раздела за мълниите.</p>
          </div>
        </div>
      </section>

      <section id="vyatyr" className="section">
        <h2>Карта на вятъра над България</h2>
        <p>Интерактивната карта е вградена чрез рамка (iframe) от услугата Windy.com и показва вятъра в реално време според модела ECMWF.</p>
        <div className="frame-wrap">
          <iframe
            title="Карта на вятъра над България от Windy.com"
            src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km%2Fh&zoom=6&overlay=wind&product=ecmwf&level=surface&lat=42.73&lon=25.48"
            loading="lazy"
          />
        </div>
        <p className="muted">Източник на картата: <a href="https://www.windy.com/" target="_blank" rel="noreferrer">Windy.com</a>. Текстовете на страницата са съставени по материалите, посочени в раздел <Link to="/sources">Източници</Link>.</p>
      </section>
    </>
  );
}
