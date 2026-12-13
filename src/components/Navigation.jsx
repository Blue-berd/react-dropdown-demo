import Dropdown from "./Dropdown";

export default function Navigation({ menuItems, onSelect }) {
  return (
    <nav>
      <a className="wordmark" href="#home">
        <span className="brand-icon">✦</span>orbit
        <span className="wordmark-dot">.</span>
      </a>
      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <Dropdown label="My account" items={menuItems} onSelect={onSelect} />
      </div>
      <button className="mobile-menu" aria-label="Open navigation">
        ☰
      </button>
    </nav>
  );
}
