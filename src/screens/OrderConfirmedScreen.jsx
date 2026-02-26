import { CheckCircle } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { Card, Btn } from "../components/UI";

export const OrderConfirmedScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", background: `radial-gradient(ellipse at 50% 40%, rgba(45,212,160,0.08), transparent 70%)` }}>
      <div style={{ width: 88, height: 88, borderRadius: "50%", background: C.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, border: `3px solid ${C.green}`, animation: "scaleIn 0.5s ease", color: C.green }}>
        <CheckCircle size={40} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: "0 0 8px" }}>Commande confirmée !</h2>
      <p style={{ fontSize: 15, fontWeight: 700, color: C.accent, margin: "0 0 20px" }}>N° CMD-2026-00157</p>
      <Card style={{ width: "100%", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: C.text, margin: "0 0 4px", fontWeight: 600 }}>2 articles • 52 500 FCFA</p>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 4px" }}>Retrait en magasin</p>
        <p style={{ fontSize: 13, color: C.textSec, margin: 0 }}>Paiement : Mobile Money</p>
      </Card>
      <p style={{ fontSize: 12, color: C.textDim, marginBottom: 28 }}>Un email de confirmation vous a été envoyé.</p>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
        <Btn onClick={() => go("E20")}>SUIVRE MA COMMANDE</Btn>
        <Btn variant="secondary" onClick={() => go("E06")}>RETOUR À L'ACCUEIL</Btn>
      </div>
      <style>{`@keyframes scaleIn { 0% { transform: scale(0); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }`}</style>
    </div>
  </div>
);
