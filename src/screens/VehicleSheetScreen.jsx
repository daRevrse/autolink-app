import { Heart, CarFront } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Card, Btn } from "../components/UI";

export const VehicleSheetScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar 
      title="Fiche véhicule" 
      onBack={() => go("E12")} 
      right={
        <button style={{ background: "none", border: "none", color: C.red, cursor: "pointer", display: "flex" }}>
          <Heart size={20} />
        </button>
      } 
    />
    <div style={{ flex: 1, overflowY: "auto", padding: "0 0 32px" }}>
      <div style={{ width: "100%", height: 200, background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.08))`, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent }}>
        <CarFront size={70} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, padding: "10px 0" }}>
        {[0, 1, 2, 3, 4].map(i => <div key={i} style={{ width: i === 2 ? 16 : 6, height: 6, borderRadius: 3, background: i === 2 ? C.accent : C.border }} />)}
      </div>
      <div style={{ padding: "0 24px" }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>Toyota RAV4 2024</h2>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.accent, marginBottom: 8 }}>18 500 000 FCFA</div>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 20px" }}>Neuf • Essence • 0 km • Automatique</p>
        <Card>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 12px", letterSpacing: 0.5, textTransform: "uppercase" }}>Spécifications techniques</h4>
          {[["Moteur", "2.5L 4 cylindres"], ["Puissance", "203 ch"], ["Transmission", "Automatique CVT"], ["Carburant", "Essence"], ["Couleur", "Blanc nacré"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 13, color: C.textSec }}>{k}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{v}</span>
            </div>
          ))}
        </Card>
        <Card>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 8px", letterSpacing: 0.5, textTransform: "uppercase" }}>Description</h4>
          <p style={{ fontSize: 13, color: C.textSec, lineHeight: 1.6, margin: 0 }}>Véhicule neuf importé directement du constructeur. Garantie 3 ans / 100 000 km. Équipé de tous les systèmes de sécurité modernes.</p>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Btn variant="secondary">DEMANDER PLUS D'INFOS</Btn>
          <Btn onClick={() => go("E14")}>JE SUIS INTÉRESSÉ</Btn>
        </div>
      </div>
    </div>
  </div>
);
