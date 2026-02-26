import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Card, TimelineItem, Btn } from "../components/UI";

export const VehicleOrderTrackingScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar title="Suivi de commande" onBack={() => go("E06")} />
    <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
      <Card style={{ background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.06))`, marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.accent, marginBottom: 4 }}>Commande #VH-2026-0042</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>Toyota RAV4 2024</div>
      </Card>
      <TimelineItem done label="Demande soumise" sub="24/02/2026 à 14:30" />
      <TimelineItem done label="Demande acceptée" sub="25/02/2026 à 09:15" />
      <TimelineItem active label="Paiement en attente" sub="Montant : 18 500 000 FCFA" />
      <TimelineItem label="Préparation du véhicule" />
      <TimelineItem label="Livraison / Retrait" />
      <TimelineItem label="Complété" />
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
        <Btn onClick={() => {}}>PROCÉDER AU PAIEMENT</Btn>
        <Btn variant="secondary">CONTACTER LE GARAGE</Btn>
      </div>
    </div>
  </div>
);
