import { useEffect } from "react";
import { CarFront } from "lucide-react";
import { C } from "../theme";

export const SplashScreen = ({ go }) => {
  useEffect(() => { const t = setTimeout(() => go("E02"), 2500); return () => clearTimeout(t); }, [go]);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", background: `radial-gradient(ellipse at 50% 30%, rgba(255,107,44,0.15), transparent 70%), ${C.bg}`, padding: 40 }}>
      <div style={{ width: 100, height: 100, borderRadius: 28, background: `linear-gradient(135deg, ${C.accent}, #E85D1A)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: `0 20px 60px ${C.accentGlow}`, marginBottom: 28, animation: "pulse 2s ease-in-out infinite" }}>
        <CarFront size={44} />
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: C.text, margin: 0, letterSpacing: -0.5 }}>AutoLink Solutions</h1>
      <p style={{ fontSize: 14, color: C.textSec, margin: "8px 0 40px", letterSpacing: 1 }}>Votre garage digital</p>
      <div style={{ width: 40, height: 3, borderRadius: 2, background: C.accent, animation: "loading 1.5s ease-in-out infinite" }} />
      <style>{`@keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } } @keyframes loading { 0% { width: 40px; opacity: 0.4; } 50% { width: 80px; opacity: 1; } 100% { width: 40px; opacity: 0.4; } }`}</style>
    </div>
  );
};
