import React from "react";
import Grain from "./components/Grain.jsx";
import GridField from "./components/GridField.jsx";
import Clock from "./components/Clock.jsx";
import Domains from "./components/Domains.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";

// Глушим то, что позволяет вытащить аватар или текст со страницы.
const BLOCKED_KEYS = ["c", "x", "s", "u", "p", "i", "j"];

export default function App() {
  React.useEffect(() => {
    const kill = (e) => {
      e.preventDefault();
      e.stopImmediatePropagation?.();
      return false;
    };
    const onKey = (e) => {
      const k = (e.key || "").toLowerCase();
      if ((e.ctrlKey || e.metaKey) && !e.altKey && BLOCKED_KEYS.includes(k)) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (e.key === "F12") e.preventDefault();
    };
    const onMenu = (e) => kill(e);

    document.addEventListener("contextmenu", onMenu);
    document.addEventListener("dragstart", kill, true);
    document.addEventListener("copy", kill, true);
    document.addEventListener("cut", kill, true);
    document.addEventListener("selectstart", kill, true);
    window.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("contextmenu", onMenu);
      document.removeEventListener("dragstart", kill, true);
      document.removeEventListener("copy", kill, true);
      document.removeEventListener("cut", kill, true);
      document.removeEventListener("selectstart", kill, true);
      window.removeEventListener("keydown", onKey, true);
    };
  }, []);

  return (
    <>
      <GridField />
      <Grain />
      <Clock />
      <main className="relative z-10">
        <Hero />
        <Domains />
      </main>
      <Footer />
    </>
  );
}
