import { useState } from "react";
import FeatureFooter from "./components/FeatureFooter";
import HeroSection from "./components/HeroSection";
import Navigation from "./components/Navigation";
import "./styles.css";

const menuItems = [
  { id: "profile", label: "View profile", icon: "◉", shortcut: "P" },
  { id: "settings", label: "Settings", icon: "⚙" },
  { id: "help", label: "Help & support", icon: "?", shortcut: "H" },
  { id: "signout", label: "Sign out", icon: "↗" },
];

export default function App() {
  const [selected, setSelected] = useState("Nothing selected yet");
  const selectItem = (item) => setSelected(item.label);

  return (
    <main className="page">
      <Navigation menuItems={menuItems} onSelect={selectItem} />
      <HeroSection
        menuItems={menuItems}
        selected={selected}
        onSelect={selectItem}
      />
      <FeatureFooter />
    </main>
  );
}
