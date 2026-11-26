import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CityCard from '../components/CityCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { searchCities } from '../services/weatherApi.js';

export default function Forecast() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const [state, setState] = useState({ status: 'idle', results: [] });
  const [sortBy, setSortBy] = useState('population');
  const [country, setCountry] = useState('all');

  const run = useCallback(async () => {
    if (!query) { setState({ status: 'idle', results: [] }); return; }
    setState({ status: 'loading', results: [] });
    try {
      const results = await searchCities(query);
      setState({ status: 'ok', results });
      setCountry('all');
    } catch (e) {
      setState({ status: 'error', error: e.message, results: [] });
    }
  }, [query]);

  useEffect(() => { run(); }, [run]);

  const countries = useMemo(() => [...new Set(state.results.map((r) => r.country).filter(Boolean))], [state.results]);

  const visible = useMemo(() => {
    const list = state.results.filter((r) => country === 'all' || r.country === country);
    return [...list].sort((a, b) => (sortBy === 'name'
      ? a.name.localeCompare(b.name, 'bg')
      : (b.population ?? 0) - (a.population ?? 0)));
  }, [state.results, sortBy, country]);

  return (
    <>
      <PageTitle kicker="Прогноза за времето" title="Намерете населено място">
        Въведете името на град или село на български или латиница. Изберете резултат, за да видите текущото време и прогнозата.
      </PageTitle>

      <SearchBar key={query} initial={query} busy={state.status === 'loading'} onSearch={(q) => setParams({ q })} />

      {state.status === 'ok' && state.results.length > 0 && (
        <div className="toolbar" aria-label="Подреждане и филтриране">
          <label>
            Подреди по
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="population">население (низходящо)</option>
              <option value="name">име (азбучно)</option>
            </select>
          </label>
          <label>
            Държава
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="all">всички ({state.results.length})</option>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <p className="muted" aria-live="polite">Показани: {visible.length}</p>
        </div>
      )}

      {state.status === 'idle' && (
        <StatusMessage type="empty" title="Започнете с търсене">
          Например „Варна“, „Bern“ или „Луцерн“. Резултатите се зареждат от Open-Meteo Geocoding API.
        </StatusMessage>
      )}
      {state.status === 'loading' && <StatusMessage type="loading" title="Търсене на населени места…" />}
      {state.status === 'error' && <StatusMessage type="error" title="Търсенето е неуспешно" onRetry={run}>{state.error}</StatusMessage>}
      {state.status === 'ok' && visible.length === 0 && (
        <StatusMessage type="empty" title={`Няма намерени места за „${query}“`}>
          Проверете правописа или опитайте с името на латиница.
        </StatusMessage>
      )}
      {state.status === 'ok' && visible.length > 0 && (
        <div className="grid grid--3 section">
          {visible.map((city) => <CityCard key={city.id} city={city} />)}
        </div>
      )}
    </>
  );
}
