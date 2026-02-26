import { useState } from "react";
import { CarFront } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Input, RadioGroup, Card, Btn } from "../components/UI";

export const PurchaseRequestScreen = ({ go }) => {
  const [payment, setPayment] = useState("Paiement intégral");
  const [delivery, setDelivery] = useState("Retrait au garage");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Demande d'achat" onBack={() => go("E13")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
        <Card style={{ background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.06))`, border: `1px solid rgba(255,107,44,0.15)` }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.textDim, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 8 }}>Véhicule sélectionné</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: C.accent, display: "flex" }}><CarFront size={24} /></span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>Toyota RAV4 2024</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.accent }}>18 500 000 FCFA</div>
            </div>
          </div>
        </Card>
        <h4 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: "20px 0 10px" }}>Proposition de prix (optionnel)</h4>
        <Input placeholder="Votre offre (FCFA)" type="number" />
        <h4 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: "8px 0 10px" }}>Mode de paiement</h4>
        <RadioGroup options={["Paiement intégral", "Paiement en plusieurs fois", "Financement"]} value={payment} onChange={setPayment} />
        <h4 style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: "8px 0 10px" }}>Mode de livraison</h4>
        <RadioGroup options={["Retrait au garage", "Livraison à domicile"]} value={delivery} onChange={setDelivery} />
        <div style={{ marginTop: 12 }}>
          <Btn onClick={() => go("E14b")}>SOUMETTRE MA DEMANDE</Btn>
        </div>
      </div>
    </div>
  );
};
