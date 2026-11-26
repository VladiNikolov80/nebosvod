import { useState } from 'react';
import { CONDITIONS, validateObservation } from '../services/journalService.js';

const EMPTY = { city: '', observed_on: new Date().toISOString().slice(0, 10), condition: '', temperature: '', note: '' };

/** Формуляр за създаване и редактиране на наблюдение, с валидация преди запис. */
export default function ObservationForm({ initial, submitLabel = 'Запиши', onSubmit, onCancel }) {
  const [values, setValues] = useState(() => ({ ...EMPTY, ...initial, note: initial?.note ?? '', temperature: initial?.temperature ?? '' }));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState('');

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateObservation(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setServerError('');
    try {
      await onSubmit(values);
      if (!initial) setValues(EMPTY);
    } catch (e) {
      setServerError(e.message);
    } finally {
      setSaving(false);
    }
  }

  const err = (f) => errors[f] && <p id={`${f}-err`} className="field-error">{errors[f]}</p>;
  const aria = (f) => ({ 'aria-invalid': Boolean(errors[f]), 'aria-describedby': errors[f] ? `${f}-err` : undefined });

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__row">
        <label className="field">
          <span>Населено място *</span>
          <input value={values.city} onChange={set('city')} maxLength={80} {...aria('city')} />
          {err('city')}
        </label>
        <label className="field">
          <span>Дата *</span>
          <input type="date" value={values.observed_on} onChange={set('observed_on')} {...aria('observed_on')} />
          {err('observed_on')}
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>Състояние *</span>
          <select value={values.condition} onChange={set('condition')} {...aria('condition')}>
            <option value="">– изберете –</option>
            {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {err('condition')}
        </label>
        <label className="field">
          <span>Температура, °C *</span>
          <input type="number" step="0.1" min="-60" max="60" value={values.temperature} onChange={set('temperature')} {...aria('temperature')} />
          {err('temperature')}
        </label>
      </div>
      <label className="field">
        <span>Бележка (до 500 знака)</span>
        <textarea rows="3" value={values.note} onChange={set('note')} maxLength={500} {...aria('note')} />
        <small className="muted">{values.note.length}/500</small>
        {err('note')}
      </label>
      {serverError && <p className="status status--error" role="alert">Грешка при запис: {serverError}</p>}
      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>{saving ? 'Записване…' : submitLabel}</button>
        {onCancel && <button type="button" className="btn btn--ghost" onClick={onCancel}>Отказ</button>}
      </div>
    </form>
  );
}
