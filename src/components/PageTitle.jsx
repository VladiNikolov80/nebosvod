/** Единно оформено заглавие на страница с надзаглавие и въвеждащ текст. */
export default function PageTitle({ kicker, title, children }) {
  return (
    <header className="page-title">
      {kicker && <p className="page-title__kicker">{kicker}</p>}
      <h1>{title}</h1>
      {children && <p className="page-title__lead">{children}</p>}
    </header>
  );
}
