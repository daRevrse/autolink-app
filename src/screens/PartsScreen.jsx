import { Search, Wrench, Settings, ShoppingCart } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { BottomNav } from "../components/BottomNav";
import { Card, Badge } from "../components/UI";

export const PartsScreen = ({ go }) => {
  const cats = ["Moteur", "Freinage", "Suspension", "Électrique", "Filtres", "Huiles"];
  const products = [
    { name: "Filtre à huile Toyota", compat: true, price: "8 500", stock: "En stock", stockColor: C.green },
    { name: "Plaquettes de frein Bosch", compat: false, price: "22 000", stock: "En stock", stockColor: C.green },
    { name: "Batterie Varta 60Ah", compat: true, price: "45 000", stock: "Stock faible (2)", stockColor: C.yellow },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar 
        title="Pièces & Accessoires" 
        onBack={() => go("E06")} 
        right={
          <button onClick={() => go("E17")} style={{ background: "none", border: "none", color: C.accent, fontWeight: 700, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", gap: 6 }}>
            <ShoppingCart size={20} /> (2)
          </button>
        } 
      />
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 24px 32px" }}>
        <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", padding: "0 14px", marginBottom: 12 }}>
          <span style={{ color: C.textDim, display: "flex" }}><Search size={18} /></span>
          <input placeholder="Rechercher une pièce..." style={{ flex: 1, background: "transparent", border: "none", padding: "12px 10px", color: C.text, fontSize: 14, outline: "none", fontFamily: "inherit" }} />
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 12, overflowX: "auto", paddingBottom: 4 }}>
          {cats.map(c => (
            <button key={c} style={{ padding: "6px 14px", borderRadius: 20, background: C.card, border: `1px solid ${C.border}`, color: C.textSec, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          {["Marque", "Véhicule", "Prix"].map(f => (
            <button key={f} style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 12px", borderRadius: 16, background: "transparent", border: `1px solid ${C.border}`, color: C.textDim, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
              <Settings size={12} /> {f}
            </button>
          ))}
        </div>
        {products.map((p, i) => (
          <Card key={i} onClick={() => go("E16")}>
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ width: 64, height: 64, borderRadius: 10, background: C.card, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.textSec, flexShrink: 0 }}>
                <Wrench size={28} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 4 }}>{p.name}</div>
                {p.compat && <div style={{ fontSize: 11, fontWeight: 600, color: C.green, marginBottom: 6 }}>✓ Compatible : Toyota Corolla 2022</div>}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: C.accent }}>{p.price} FCFA</span>
                  <Badge color={p.stockColor}>{p.stock}</Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <BottomNav active="E06" go={go} />
    </div>
  );
};
