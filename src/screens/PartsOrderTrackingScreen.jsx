import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Card, TimelineItem, Btn } from "../components/UI";

export const PartsOrderTrackingScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar title="Suivi de commande" onBack={() => go("E06")} />
    <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
      <Card style={{ background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.06))`, marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.accent, marginBottom: 4 }}>Commande #CMD-2026-00157</div>
        <div style={{ fontSize: 14, color: C.textSec }}>2 articles • 52 500 FCFA</div>
      </Card>
      <TimelineItem done label="Commande reçue" sub="24/02/2026 à 15:00" />
      <TimelineItem done label="Paiement confirmé" sub="24/02/2026 à 15:02" />
      <TimelineItem active label="En préparation" sub="Préparation en cours..." />
      <TimelineItem label="Prêt pour retrait" />
      <TimelineItem label="Retiré / Livré" />
      <Card>
        <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 12px", letterSpacing: 0.5, textTransform: "uppercase" }}>Détail articles</h4>
        {[["Filtre à huile Toyota x1", "8 500 F"], ["Plaquettes frein Bosch x2", "44 000 F"]].map(([name, price]) => (
          <div key={name} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 13, color: C.text }}>{name}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.accent }}>{price}</span>
          </div>
        ))}
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Btn onClick={() => {}}>TÉLÉCHARGER LA FACTURE</Btn>
        <Btn variant="secondary">CONTACTER LE SUPPORT</Btn>
      </div>
    </div>
  </div>
);
