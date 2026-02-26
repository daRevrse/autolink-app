import { useState } from "react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { RadioGroup, Divider, Card, Btn } from "../components/UI";

export const CheckoutScreen = ({ go }) => {
  const [deliveryMode, setDeliveryMode] = useState("Retrait en magasin (gratuit)");
  const [paymentMode, setPaymentMode] = useState("Mobile Money (Wave, TMoney)");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Finaliser la commande" onBack={() => go("E17")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
        <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
          {[1, 2, 3].map(i => <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: C.accent }} />)}
        </div>
        <h4 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: "0 0 4px" }}>Étape 1/3 — Livraison</h4>
        <p style={{ fontSize: 12, color: C.textDim, margin: "0 0 12px" }}>Mode de livraison</p>
        <RadioGroup options={["Retrait en magasin (gratuit)", "Livraison à domicile (2 000 F)", "Installation au garage"]} value={deliveryMode} onChange={setDeliveryMode} />
        <Divider />
        <h4 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: "0 0 4px" }}>Étape 2/3 — Paiement</h4>
        <p style={{ fontSize: 12, color: C.textDim, margin: "0 0 12px" }}>Mode de paiement</p>
        <RadioGroup options={["Mobile Money (Wave, TMoney)", "Carte bancaire (Visa/MC)", "Virement bancaire", "Paiement à la livraison"]} value={paymentMode} onChange={setPaymentMode} />
        <Divider />
        <h4 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: "0 0 12px" }}>Étape 3/3 — Récapitulatif</h4>
        <Card style={{ background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.04))` }}>
          {[["Articles (2)", "52 500 FCFA"], ["Livraison", "Gratuit"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 13, color: C.textSec }}>{k}</span>
              <span style={{ fontSize: 13, color: C.text }}>{v}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0" }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.text }}>Total</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: C.accent }}>52 500 FCFA</span>
          </div>
        </Card>
        <Btn onClick={() => go("E19")}>CONFIRMER ET PAYER</Btn>
      </div>
    </div>
  );
};
