import { CarFront, Edit3, Wrench, FileText, Calendar, ChevronRight } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Card, Btn } from "../components/UI";

export const VehicleDetailScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar 
      title="Détail Véhicule" 
      onBack={() => go("E09")} 
      right={
        <button style={{ background: "none", border: "none", color: C.accent, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          <Edit3 size={16} /> Éditer
        </button>
      } 
    />
    <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
      <div style={{ width: "100%", height: 160, borderRadius: 16, background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.08))`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, border: `1px solid ${C.border}`, color: C.accent }}>
        <CarFront size={60} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: "0 0 6px" }}>Toyota Corolla 2022</h2>
      <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 20px" }}>TG 1234 AA • Essence • 32 450 km</p>
      <Card>
        <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 12px", letterSpacing: 0.5, textTransform: "uppercase" }}>Informations</h4>
        {[["N° Châssis", "JTDXXXXXXXX"], ["Mise en circulation", "01/06/2022"], ["Couleur", "Gris métallisé"], ["N° Série moteur", "2ZR-XXXX"]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 13, color: C.textSec }}>{k}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{v}</span>
          </div>
        ))}
      </Card>
      <Card>
        <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 14px", letterSpacing: 0.5, textTransform: "uppercase" }}>Historique des interventions</h4>
        {[["Vidange", "12/01/2026", "25 000 F"], ["Freins avant", "05/11/2025", "85 000 F"]].map(([label, date, cost]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div style={{ color: C.textDim, marginTop: 2 }}><Wrench size={16} /></div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{label}</div>
                <div style={{ fontSize: 12, color: C.textDim }}>{date}</div>
              </div>
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.accent }}>{cost}</span>
          </div>
        ))}
        <button style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: C.accent, fontSize: 13, fontWeight: 600, cursor: "pointer", marginTop: 10, padding: 0 }}>
          Voir tout l'historique <ChevronRight size={16} />
        </button>
      </Card>
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <Card style={{ flex: 1, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ color: C.textSec }}><FileText size={24} /></div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.textSec, marginTop: 8 }}>Documents (3)</div>
        </Card>
        <Card style={{ flex: 1, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ color: C.blue }}><Calendar size={24} /></div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.blue, marginTop: 8 }}>15/03/2026</div>
        </Card>
      </div>
      <Btn onClick={() => {}}>DEMANDER UN ENTRETIEN</Btn>
    </div>
  </div>
);
