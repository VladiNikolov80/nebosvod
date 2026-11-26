import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage.jsx';
import ObservationForm from '../components/ObservationForm.jsx';
import { deleteObservation, getObservation, updateObservation } from '../services/journalService.js';
import { isSupabaseConfigured } from '../services/supabase.js';
import { useAuth } from '../services/AuthContext.jsx';
import { fmtLongDate } from '../services/format.js';

export default function JournalEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [state, setState] = useState({ status: 'loading' });
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) { setState({ status: 'error', error: 'Supabase не е конфигуриран.' }); return; }
    setState({ status: 'loading' });
    try {
      const row = await getObservation(id);
      setState(row ? { status: 'ok', row } : { status: 'missing' });
    } catch (e) {
      setState({ status: 'error', error: e.message });
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function handleUpdate(values) {
    const row = await updateObservation(id, values);
    setState({ status: 'ok', row });
    setEditing(false);
    setNotice('Промените са записани.');
  }

  async function handleDelete() {
    if (!window.confirm('Сигурни ли сте, че искате да изтриете това наблюдение? Действието е необратимо.')) return;
    try {
      await deleteObservation(id);
      navigate('/journal');
    } catch (e) {
      setNotice(`Грешка при изтриване: ${e.message}`);
    }
  }

  const back = <Link to="/journal" className="link-back">← Към дневника</Link>;

  if (state.status === 'loading') return <>{back}<StatusMessage type="loading" title="Зареждане на записа…" /></>;
  if (state.status === 'error') return <>{back}<StatusMessage type="error" title="Записът не може да бъде зареден" onRetry={load}>{state.error}</StatusMessage></>;
  if (state.status === 'missing') return <>{back}<StatusMessage type="empty" title="Записът не съществува">Възможно е да е бил изтрит.</StatusMessage></>;

  const { row } = state;
  const isOwner = user?.id === row.user_id;

  return (
    <>
      {back}
      <article className="card entry">
        <p className="page-title__kicker">{fmtLongDate(row.observed_on)}</p>
        <h1>{row.city}</h1>
        {notice && <p className="status status--success" role="status">{notice}</p>}
        {editing ? (
          <ObservationForm initial={row} submitLabel="Запази промените" onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
        ) : (
          <>
            <dl className="facts facts--panel">
              <div><dt>Състояние</dt><dd><span className={`tag tag--${row.condition}`}>{row.condition}</span></dd></div>
              <div><dt>Температура</dt><dd>{Number(row.temperature).toFixed(1)} °C</dd></div>
              <div><dt>Добавено на</dt><dd>{fmtLongDate(row.created_at)}</dd></div>
            </dl>
            <p className="entry__note">{row.note || 'Без бележка.'}</p>
            {isOwner ? (
              <div className="form__actions">
                <button type="button" className="btn btn--primary" onClick={() => setEditing(true)}>Редактирай</button>
                <button type="button" className="btn btn--danger" onClick={handleDelete}>Изтрий</button>
              </div>
            ) : (
              <p className="muted">Само авторът на записа може да го редактира или изтрие.</p>
            )}
          </>
        )}
      </article>
    </>
  );
}
