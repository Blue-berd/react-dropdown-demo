import { useState } from "react";

/** A small accessible menu that opens on hover/focus and closes after selection. */
export default function Dropdown({ items, label = "Actions", onSelect }) {
  const [open, setOpen] = useState(false);
  const choose = (item) => {
    onSelect?.(item);
    setOpen(false);
  };
  return (
    <div
      className="dropdown"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className={`dropdown-trigger ${open ? "is-open" : ""}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {label}
        <span className="caret">⌄</span>
      </button>
      {open && (
        <div className="dropdown-menu" role="menu">
          {items.map((item) => (
            <button
              role="menuitem"
              className="dropdown-item"
              key={item.id ?? item.label}
              onClick={() => choose(item)}
            >
              <span className="item-icon">{item.icon || "·"}</span>
              <span>{item.label}</span>
              {item.shortcut && <kbd>{item.shortcut}</kbd>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
