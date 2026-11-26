import { useState } from 'react';

/** Формуляр за търсене на населено място. */
export default function SearchBar({ initial = '', onSearch, busy = false }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const query = value.trim();
    if (query.length < 2) {
      setError('Въведете поне 2 букви от името на населеното място.');
      return;
    }
    setError('');
    onSearch(query);
  }

  return (
    <form className="search" onSubmit={handleSubmit} role="search" noValidate>
      <label htmlFor="city-search" className="visually-hidden">Населено място</label>
      <input
        id="city-search"
        type="search"
        placeholder="Например: Варна, София, Люцерн…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'city-search-error' : undefined}
        autoComplete="off"
      />
      <button type="submit" className="btn btn--primary" disabled={busy}>
        {busy ? 'Търсене…' : 'Търси'}
      </button>
      {error && <p id="city-search-error" className="field-error">{error}</p>}
    </form>
  );
}
