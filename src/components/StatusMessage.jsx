/** Показва състояние „зареждане“, „няма резултати“, „грешка“ или „успех“. */
export default function StatusMessage({ type, title, children, onRetry }) {
  if (type === 'loading') {
    return (
      <div className="status status--loading" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <p>{title ?? 'Зареждане на данните…'}</p>
      </div>
    );
  }
  return (
    <div className={`status status--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <p className="status__title">{title}</p>
      {children && <p className="status__text">{children}</p>}
      {onRetry && (
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Опитай отново
        </button>
      )}
    </div>
  );
}
