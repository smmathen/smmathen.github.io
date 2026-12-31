import React, { useEffect, useState } from "react";
import About from "./components/About";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Sneak from "./components/Sneak";
import TennisBallCursor from "./components/TennisBallCursor";
import TennisPongModal from "./components/TennisPongModal";
import LiveTicker from "./components/LiveTicker";

const SNEAK_MS = 1500;

function shouldShowSneak() {
  try {
    return sessionStorage.getItem("hasSeenSneak") !== "true";
  } catch {
    return false;
  }
}

function App() {
  const [showSneak, setShowSneak] = useState(shouldShowSneak);
  const [isTennisOpen, setIsTennisOpen] = useState(false);

  useEffect(() => {
    document.title = "Shawn Mathen";
    if (!showSneak) return undefined;

    const dismiss = () => {
      try {
        sessionStorage.setItem("hasSeenSneak", "true");
      } catch {
        // Storage can be unavailable; the intro just shows again next time.
      }
      setShowSneak(false);
    };
    const timeoutId = window.setTimeout(dismiss, SNEAK_MS);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("click", dismiss);
    window.addEventListener("keydown", dismiss);

    return () => {
      window.clearTimeout(timeoutId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("click", dismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, [showSneak]);

  // The site mounts underneath the intro so it is ready when the intro ends.
  return (
    <>
      {showSneak && <Sneak />}
      <TennisBallCursor />
      <div
        className="text-broadcast-slate min-h-screen"
        inert={showSneak ? "" : undefined}
      >
        <LiveTicker />
        <Navbar />
        <Home onOpenTennis={() => setIsTennisOpen(true)} />
        <About />
        <Skills />
        <Work />
        <TennisPongModal
          isOpen={isTennisOpen}
          onClose={() => setIsTennisOpen(false)}
        />
      </div>
    </>
  );
}

export default App;
