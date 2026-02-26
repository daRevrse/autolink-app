import { CarFront, Wrench, FileText, KeyRound, Truck, PenTool, AlertTriangle, Calendar } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/UI";

export const HomeScreen = ({ go }) => {
  const services = [
    { icon: <CarFront size={28} />, label: "Achat véhicules", target: "E12" },
    { icon: <Wrench size={28} />, label: "Pièces & Accessoires", target: "E15" },
    { icon: <FileText size={28} />, label: "Dédouanement", target: null },
    { icon: <KeyRound size={28} />, label: "Location", target: null },
    { icon: <Truck size={28} />, label: "Course / Transport", target: null },
    { icon: <PenTool size={28} />, label: "Entretien & Réparation", target: null },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "16px 24px 0" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>Bonjour, Jean 👋</h2>
          <p style={{ fontSize: 13, color: C.textSec, margin: 0 }}>Bienvenue sur AutoLink Solutions</p>
        </div>
        <div style={{ padding: "20px 24px" }}>
          <Card onClick={() => go("E10")} style={{ background: `linear-gradient(135deg, ${C.card} 0%, rgba(255,107,44,0.06) 100%)`, border: `1px solid rgba(255,107,44,0.15)` }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.textDim, marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>Mon véhicule principal</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: C.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent }}>
                <CarFront size={24} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Toyota Corolla 2022</div>
                <div style={{ fontSize: 12, color: C.textSec }}>TG 1234 AA • 32 450 km</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, background: C.blueSoft, color: C.blue }}>
              <Calendar size={14} />
              <span style={{ fontSize: 12, fontWeight: 600 }}>Prochain entretien : 15 mars 2026</span>
            </div>
          </Card>
        </div>
        <div style={{ padding: "0 24px 24px" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, margin: "0 0 14px" }}>Nos services</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {services.map(s => (
              <button key={s.label} onClick={() => s.target && go(s.target)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "18px 12px", background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, cursor: s.target ? "pointer" : "default", opacity: s.target ? 1 : 0.5, transition: "all 0.2s", color: C.text }}>
                {s.icon}
                <span style={{ fontSize: 12, fontWeight: 600, textAlign: "center" }}>{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="E06" go={go} />
    </div>
  );
};
