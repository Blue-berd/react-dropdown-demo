import { useState } from "react";
import { createRoot } from "react-dom/client";
import Dropdown from "./Dropdown";
import "./styles.css";

const menuItems = [
  { id: "profile", label: "View profile", icon: "◉", shortcut: "P" },
  { id: "settings", label: "Settings", icon: "⚙" },
  { id: "help", label: "Help & support", icon: "?", shortcut: "H" },
  { id: "divider", divider: true },
  { id: "signout", label: "Sign out", icon: "↗" },
].filter((item) => !item.divider);
function App() {
  const [selected, setSelected] = useState("Nothing selected yet");
  return (
    <main className="page">
      <nav>
        <a className="wordmark" href="#home">
          <span className="brand-icon">✦</span>orbit
          <span className="wordmark-dot">.</span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Dropdown
            label="My account"
            items={menuItems}
            onSelect={(item) => setSelected(item.label)}
          />
        </div>
        <button className="mobile-menu" aria-label="Open navigation">
          ☰
        </button>
      </nav>
      <section className="hero">
        <div className="hero-copy">
          <span className="pill">
            <i /> A SMALL COMPONENT, MADE WELL
          </span>
          <h1>
            Good menus
            <br />
            make <em>good moments.</em>
          </h1>
          <p>
            A thoughtfully simple dropdown menu, ready to find its place in your
            project. Move over the button to take a look.
          </p>
          <div className="hero-actions">
            <Dropdown
              label="Explore options"
              items={menuItems}
              onSelect={(item) => setSelected(item.label)}
            />
            <span className="hover-note">↖ try hovering here</span>
          </div>
          <div className="selected-note">
            Last selection <strong>{selected}</strong>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-circle circle-a" />
          <div className="art-circle circle-b" />
          <span className="spark">✳</span>
          <span className="art-caption">
            A little order
            <br />
            in the orbit.
          </span>
        </div>
      </section>
      <section className="bottom">
        <span>DESIGNED TO FIT RIGHT IN</span>
        <div>
          <span>⌘ React</span>
          <span>✳ Accessible</span>
          <span>↗ Lightweight</span>
        </div>
      </section>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
