import { Wrench, Minus, Plus } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Card, Btn } from "../components/UI";

export const CartScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar title="Mon Panier" onBack={() => go("E15")} />
    <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
      <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 16px" }}>2 articles dans votre panier</p>
      {[
        { name: "Filtre à huile Toyota", qty: 1, price: "8 500" },
        { name: "Plaquettes frein Bosch", qty: 2, price: "44 000" },
      ].map((item, i) => (
        <Card key={i}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 52, height: 52, borderRadius: 10, background: C.card, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.textSec, flexShrink: 0 }}>
              <Wrench size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 8 }}>{item.name}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button style={{ width: 28, height: 28, borderRadius: 8, background: C.card, border: `1px solid ${C.border}`, color: C.text, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={14} /></button>
                  <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{item.qty}</span>
                  <button style={{ width: 28, height: 28, borderRadius: 8, background: C.accentSoft, border: `1px solid ${C.accent}`, color: C.accent, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={14} /></button>
                </div>
                <span style={{ fontSize: 15, fontWeight: 800, color: C.accent }}>{item.price} F</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
      <Card style={{ background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.04))` }}>
        {[["Sous-total", "52 500 FCFA"], ["Livraison", "2 000 FCFA"]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 13, color: C.textSec }}>{k}</span>
            <span style={{ fontSize: 13, color: C.text }}>{v}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0" }}>
          <span style={{ fontSize: 16, fontWeight: 800, color: C.text }}>Total</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: C.accent }}>54 500 FCFA</span>
        </div>
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
        <Btn onClick={() => go("E18")}>VALIDER MA COMMANDE</Btn>
        <Btn variant="secondary" onClick={() => go("E15")}>CONTINUER MES ACHATS</Btn>
      </div>
    </div>
  </div>
);
