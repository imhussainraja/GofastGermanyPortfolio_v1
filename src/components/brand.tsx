export function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand${light ? " brand-light" : ""}`} href="/" aria-label="GoFast Germany home">
    <svg viewBox="0 0 54 38" aria-hidden="true"><path fill="#171c25" d="M0 2h14l18 17-8 8L0 2Z"/><path fill="#df3029" d="M14 2h14l18 17-8 8L14 2Z"/><path fill="#f4bd16" d="M28 2h9l17 17-17 17H23l17-17L28 2Z"/><path fill="#e5a500" d="m23 19 8 8-9 9H8l15-17Z"/><path fill="#f4bd16" d="m9 19 8 8-9 9H0l9-17Z"/></svg>
    <span>GOFAST<span className="brand-germany">GERMANY</span></span>
  </a>;
}
