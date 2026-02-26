import { Wrench, ShoppingCart, Check, Minus, Plus } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Card, Badge, Btn } from "../components/UI";

export const ProductDetailScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar 
      title="Détail produit" 
      onBack={() => go("E15")} 
      right={
        <button onClick={() => go("E17")} style={{ background: "none", border: "none", color: C.accent, fontWeight: 700, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", gap: 6 }}>
          <ShoppingCart size={20} /> (2)
        </button>
      } 
    />
    <div style={{ flex: 1, overflowY: "auto", padding: "0 0 32px" }}>
      <div style={{ width: "100%", height: 200, background: C.card, display: "flex", alignItems: "center", justifyContent: "center", color: C.textSec }}>
        <Wrench size={60} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, padding: "10px 0" }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: i === 1 ? 16 : 6, height: 6, borderRadius: 3, background: i === 1 ? C.accent : C.border }} />)}
      </div>
      <div style={{ padding: "0 24px" }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>Filtre à huile Toyota Genuine</h2>
        <p style={{ fontSize: 12, color: C.textDim, margin: "0 0 8px" }}>Réf : TOY-OF-04152-YZZA1</p>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.accent, marginBottom: 8 }}>8 500 FCFA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <Badge color={C.green}>En stock</Badge>
          <span style={{ fontSize: 12, color: C.textSec }}>• Livraison sous 24h</span>
        </div>
        <Card>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 10px", letterSpacing: 0.5, textTransform: "uppercase" }}>Compatibilité</h4>
          {["Toyota Corolla 2018-2024", "Toyota Camry 2018-2024", "Toyota RAV4 2019-2024"].map(v => (
            <div key={v} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}>
              <span style={{ color: C.green, display: "flex" }}><Check size={16} /></span>
              <span style={{ fontSize: 13, color: C.text }}>{v}</span>
            </div>
          ))}
        </Card>
        <Card>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: C.textDim, margin: "0 0 8px", letterSpacing: 0.5, textTransform: "uppercase" }}>Description</h4>
          <p style={{ fontSize: 13, color: C.textSec, lineHeight: 1.6, margin: 0 }}>Filtre à huile d'origine Toyota. Garantit une filtration optimale et protège le moteur contre les impuretés. Remplacement recommandé tous les 10 000 km.</p>
        </Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginBottom: 16 }}>
          <span style={{ fontSize: 13, color: C.textSec }}>Quantité :</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button style={{ width: 36, height: 36, borderRadius: 10, background: C.card, border: `1px solid ${C.border}`, color: C.text, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={18} /></button>
            <span style={{ fontSize: 18, fontWeight: 700, color: C.text, minWidth: 24, textAlign: "center" }}>1</span>
            <button style={{ width: 36, height: 36, borderRadius: 10, background: C.accentSoft, border: `1px solid ${C.accent}`, color: C.accent, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={18} /></button>
          </div>
        </div>
        <Btn onClick={() => go("E17")}>AJOUTER AU PANIER</Btn>
      </div>
    </div>
  </div>
);
