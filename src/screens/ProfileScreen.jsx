import { CarFront, ClipboardList, BellRing, CreditCard, ChevronRight } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { BottomNav } from "../components/BottomNav";
import { Card, Btn } from "../components/UI";

export const ProfileScreen = ({ go }) => {
  const links = [
    { icon: <CarFront size={18} />, label: "Mes véhicules (2)", target: "E09" },
    { icon: <ClipboardList size={18} />, label: "Historique commandes", target: null },
    { icon: <BellRing size={18} />, label: "Préférences notifications", target: null },
    { icon: <CreditCard size={18} />, label: "Moyens de paiement", target: null },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Mon Profil" onBack={() => go("E06")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, #E85D1A)`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 12, boxShadow: `0 8px 30px ${C.accentGlow}`, fontWeight: 800, color: "#fff" }}>JD</div>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>Jean DUPONT</h3>
          <p style={{ fontSize: 13, color: C.textSec, margin: 0 }}>jean.dupont@email.com</p>
        </div>
        <Card>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 14px", letterSpacing: 0.5, textTransform: "uppercase" }}>Informations personnelles</h4>
          {[["Nom", "DUPONT"], ["Prénom", "Jean"], ["Sexe", "Homme"], ["Téléphone", "+228 90 XX XX XX"], ["Adresse", "Lomé, Togo"], ["CIN", "•••••XX"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 13, color: C.textSec }}>{k}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{v}</span>
            </div>
          ))}
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 20 }}>
          {links.map(l => (
            <button key={l.label} onClick={() => l.target && go(l.target)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: C.card, border: "none", borderBottom: `1px solid ${C.border}`, color: C.text, fontSize: 14, fontWeight: 600, cursor: l.target ? "pointer" : "default", opacity: l.target ? 1 : 0.5, textAlign: "left" }}>
              <span style={{ color: C.textSec }}>{l.icon}</span>
              <span>{l.label}</span>
              <span style={{ marginLeft: "auto", color: C.textDim }}><ChevronRight size={16} /></span>
            </button>
          ))}
        </div>
        <Btn onClick={() => go("E08")}>MODIFIER MES INFORMATIONS</Btn>
        <div style={{ marginTop: 10 }}>
          <Btn variant="ghost" onClick={() => go("E02")} style={{ color: C.red }}>DÉCONNEXION</Btn>
        </div>
      </div>
      <BottomNav active="E07" go={go} />
    </div>
  );
};
