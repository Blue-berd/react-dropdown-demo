import Dropdown from "./Dropdown";

export default function HeroSection({ menuItems, selected, onSelect }) {
  return (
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
            onSelect={onSelect}
          />
          <span className="hover-note">↖ try hovering here</span>
        </div>
        <div className="selected-note">
          Last selection <strong>{selected}</strong>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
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
  );
}
