import { Search, CarFront } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { BottomNav } from "../components/BottomNav";
import { Card, Badge } from "../components/UI";

export const VehiclesForSaleScreen = ({ go }) => {
  const vehicles = [
    { name: "Toyota RAV4 2024", state: "Neuf", fuel: "Essence", km: "0 km", price: "18 500 000", color: C.green },
    { name: "Honda CR-V 2021", state: "Occasion", fuel: "Diesel", km: "45 000 km", price: "12 000 000", color: C.green },
    { name: "Hyundai Tucson 2023", state: "Neuf", fuel: "Hybride", km: "0 km", price: "16 800 000", color: C.yellow },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Véhicules à vendre" onBack={() => go("E06")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 24px 32px" }}>
        <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", padding: "0 14px", marginBottom: 12 }}>
          <span style={{ color: C.textDim, display: "flex" }}><Search size={18} /></span>
          <input placeholder="Rechercher un véhicule..." style={{ flex: 1, background: "transparent", border: "none", padding: "12px 10px", color: C.text, fontSize: 14, outline: "none", fontFamily: "inherit" }} />
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto" }}>
          {["Marque", "Année", "Prix", "État"].map(f => (
            <button key={f} style={{ padding: "6px 14px", borderRadius: 20, background: C.card, border: `1px solid ${C.border}`, color: C.textSec, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>{f}</button>
          ))}
        </div>
        <p style={{ fontSize: 13, color: C.textDim, margin: "0 0 12px" }}>{vehicles.length} véhicules disponibles</p>
        {vehicles.map((v, i) => (
          <Card key={i} onClick={() => go("E13")}>
            <div style={{ width: "100%", height: 120, borderRadius: 10, background: `linear-gradient(135deg, ${C.card}, rgba(255,107,44,0.05))`, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent, marginBottom: 12, border: `1px solid ${C.border}` }}>
              <CarFront size={44} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, margin: "0 0 4px" }}>{v.name}</h3>
            <p style={{ fontSize: 12, color: C.textSec, margin: "0 0 8px" }}>{v.state} • {v.fuel} • {v.km}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: C.accent }}>{v.price} FCFA</span>
              <Badge color={v.color}>Disponible</Badge>
            </div>
          </Card>
        ))}
      </div>
      <BottomNav active="E09" go={go} />
    </div>
  );
};
