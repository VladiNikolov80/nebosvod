import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import ObservationForm from '../components/ObservationForm.jsx';
import { CONDITIONS, createObservation, listObservations } from '../services/journalService.js';
import { isSupabaseConfigured } from '../services/supabase.js';
import { useAuth } from '../services/AuthContext.jsx';
import { fmtLongDate } from '../services/format.js';

export default function Journal() {
  const { user } = useAuth();
  const [state, setState] = useState({ status: 'loading', rows: [] });
  const [search, setSearch] = useState('');
  const [condition, setCondition] = useState('all');
  const [sort, setSort] = useState('date-desc');
  const [onlyMine, setOnlyMine] = useState(false);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setState((s) => ({ ...s, status: 'loading' }));
    try {
      setState({ status: 'ok', rows: await listObservations() });
    } catch (e) {
      setState({ status: 'error', error: e.message, rows: [] });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = state.rows.filter((r) => (condition === 'all' || r.condition === condition)
      && (!q || r.city.toLowerCase().includes(q))
      && (!onlyMine || r.user_id === user?.id));
    const sorters = {
      'date-desc': (a, b) => b.observed_on.localeCompare(a.observed_on),
      'date-asc': (a, b) => a.observed_on.localeCompare(b.observed_on),
      'temp-desc': (a, b) => b.temperature - a.temperature,
      'temp-asc': (a, b) => a.temperature - b.temperature,
    };
    return [...list].sort(sorters[sort]);
  }, [state.rows, search, condition, sort, onlyMine, user]);

  const average = visible.length ? (visible.reduce((s, r) => s + Number(r.temperature), 0) / visible.length).toFixed(1) : null;

  async function handleCreate(values) {
    const row = await createObservation(values);
    setState((s) => ({ ...s, rows: [row, ...s.rows] }));
    setNotice(`Наблюдението за ${row.city} е записано успешно.`);
  }

  return (
    <>
      <PageTitle kicker="Собствени данни в Supabase" title="Дневник на наблюденията">
        Записвайте какво е било времето там, където сте. Записите се съхраняват в облачна база данни
        и всеки потребител може да редактира и изтрива само своите.
      </PageTitle>

      {!isSupabaseConfigured && (
        <StatusMessage type="empty" title="Базата данни още не е свързана">
          Създайте проект в Supabase, изпълнете файла supabase/schema.sql и попълнете .env.local (вижте README.md).
        </StatusMessage>
      )}

      {isSupabaseConfigured && (
        <div className="journal">
          <section className="card journal__form" aria-labelledby="new-obs">
            <h2 id="new-obs">Ново наблюдение</h2>
            {user ? (
              <>
                {notice && <p className="status status--success" role="status">{notice}</p>}
                <ObservationForm submitLabel="Добави наблюдение" onSubmit={handleCreate} />
              </>
            ) : (
              <p>За да добавяте записи, <Link to="/login">влезте в профила си</Link>. Разглеждането е достъпно за всички.</p>
            )}
          </section>

          <section className="journal__list" aria-labelledby="obs-list">
            <h2 id="obs-list">Записи</h2>
            <div className="toolbar">
              <label>Град<input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Търсене по град" /></label>
              <label>
                Състояние
                <select value={condition} onChange={(e) => setCondition(e.target.value)}>
                  <option value="all">всички</option>
                  {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label>
                Подреди
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="date-desc">най-нови първо</option>
                  <option value="date-asc">най-стари първо</option>
                  <option value="temp-desc">най-топли първо</option>
                  <option value="temp-asc">най-студени първо</option>
                </select>
              </label>
              {user && (
                <label className="check"><input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} /> само моите</label>
              )}
            </div>

            {state.status === 'loading' && <StatusMessage type="loading" title="Зареждане на записите…" />}
            {state.status === 'error' && <StatusMessage type="error" title="Записите не могат да бъдат заредени" onRetry={load}>{state.error}</StatusMessage>}
            {state.status === 'ok' && visible.length === 0 && (
              <StatusMessage type="empty" title="Няма записи по зададените критерии">Променете филтрите или добавете ново наблюдение.</StatusMessage>
            )}
            {state.status === 'ok' && visible.length > 0 && (
              <>
                <p className="muted">Записи: {visible.length} · средна температура: {average} °C</p>
                <table className="table">
                  <thead>
                    <tr><th scope="col">Дата</th><th scope="col">Град</th><th scope="col">Състояние</th><th scope="col">°C</th><th scope="col"><span className="visually-hidden">Действия</span></th></tr>
                  </thead>
                  <tbody>
                    {visible.map((r) => (
                      <tr key={r.id}>
                        <td>{fmtLongDate(r.observed_on)}</td>
                        <td>{r.city}{r.user_id === user?.id && <span className="badge">мой</span>}</td>
                        <td><span className={`tag tag--${r.condition}`}>{r.condition}</span></td>
                        <td className="num">{Number(r.temperature).toFixed(1)}</td>
                        <td><Link to={`/journal/${r.id}`} className="link-arrow">Детайли</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
