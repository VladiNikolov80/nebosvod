import { useState } from 'react';
import PageTitle from '../components/PageTitle.jsx';
import MapFrame from '../components/MapFrame.jsx';
import { sendContactMessage, validateContact } from '../services/contactService.js';
import { isSupabaseConfigured } from '../services/supabase.js';

const EMPTY = { name: '', email: '', topic: '', message: '', consent: false };

export default function Contacts() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle' });

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const aria = (f) => ({ 'aria-invalid': Boolean(errors[f]), 'aria-describedby': errors[f] ? `c-${f}-err` : undefined });
  const err = (f) => errors[f] && <p id={`c-${f}-err`} className="field-error">{errors[f]}</p>;

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ type: 'sending' });
    try {
      await sendContactMessage(values);
      setValues(EMPTY);
      setStatus({ type: 'success' });
    } catch (e) {
      setStatus({ type: 'error', message: e.message });
    }
  }

  return (
    <>
      <PageTitle kicker="Връзка с нас" title="Контакти">
        Имате въпрос, предложение или сте забелязали грешка? Пишете ни чрез формуляра – отговаряме в рамките на два работни дни.
      </PageTitle>

      <div className="split split--contact">
        <form className="card form" onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">Формуляр за контакт</h2>
          <div className="form__row">
            <label className="field"><span>Име и фамилия *</span><input value={values.name} onChange={set('name')} autoComplete="name" {...aria('name')} />{err('name')}</label>
            <label className="field"><span>Имейл *</span><input type="email" value={values.email} onChange={set('email')} autoComplete="email" {...aria('email')} />{err('email')}</label>
          </div>
          <fieldset className="field radio-group" {...aria('topic')}>
            <legend>Тема на запитването *</legend>
            {['Въпрос', 'Предложение', 'Грешка в сайта'].map((t) => (
              <label key={t} className="check"><input type="radio" name="topic" value={t} checked={values.topic === t} onChange={set('topic')} /> {t}</label>
            ))}
            {err('topic')}
          </fieldset>
          <label className="field"><span>Съобщение *</span><textarea rows="6" value={values.message} onChange={set('message')} maxLength={2000} {...aria('message')} />{err('message')}</label>
          <label className="check"><input type="checkbox" checked={values.consent} onChange={set('consent')} {...aria('consent')} /> Съгласен(а) съм данните ми да бъдат използвани само за отговор на запитването. *</label>
          {err('consent')}

          {status.type === 'success' && <p className="status status--success" role="status">Благодарим! Съобщението е изпратено успешно.</p>}
          {status.type === 'error' && <p className="status status--error" role="alert">Съобщението не е изпратено: {status.message}</p>}
          {!isSupabaseConfigured && <p className="muted">Забележка: изпращането изисква свързана база данни Supabase.</p>}

          <div className="form__actions">
            <button type="submit" className="btn btn--primary" disabled={status.type === 'sending'}>{status.type === 'sending' ? 'Изпращане…' : 'Изпрати'}</button>
            <button type="reset" className="btn btn--ghost" onClick={() => { setValues(EMPTY); setErrors({}); setStatus({ type: 'idle' }); }}>Изчисти</button>
          </div>
        </form>

        <aside className="contact-info">
          <div className="card">
            <h2>Данни за контакт</h2>
            <dl className="contact-list">
              <dt>Автор</dt><dd>Владислав Николаев Николов</dd>
              <dt>Учебно заведение</dt><dd>Варненски свободен университет „Черноризец Храбър“</dd>
              <dt>Адрес</dt><dd>к.к. „Чайка“, 9007 Варна, България</dd>
              <dt>Имейл</dt><dd><a href="mailto:kontakt@nebosvod.example">kontakt@nebosvod.example</a></dd>
              <dt>Уебсайт на ВСУ</dt><dd><a href="https://www.vfu.bg/" target="_blank" rel="noreferrer">www.vfu.bg</a></dd>
            </dl>
          </div>
          <MapFrame latitude={43.2370} longitude={28.0050} zoom={0.02} title="Карта на местоположението на ВСУ „Черноризец Храбър“" />
        </aside>
      </div>
    </>
  );
}
