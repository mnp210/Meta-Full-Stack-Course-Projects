export default function Heading({ firstName, subtitle }) {
  return (
    <header className="hero-header">
      <p className="eyebrow">Course 05 · React Basics</p>
      <h1>Hello, {firstName}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </header>
  );
}
