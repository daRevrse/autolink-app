import { CarFront, AlertTriangle, Calendar, Star } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { BottomNav } from "../components/BottomNav";
import { Card, Badge, Btn } from "../components/UI";

export const MyVehiclesScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar title="Mes Véhicules" onBack={() => go("E06")} />
    <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
      <Card onClick={() => go("E10")} style={{ position: "relative" }}>
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <Badge color={C.accent} bg={C.accentSoft}>
            <Star size={10} fill={C.accent} /> Principal
          </Badge>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: C.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent }}>
            <CarFront size={26} />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Toyota Corolla 2022</div>
            <div style={{ fontSize: 12, color: C.textSec }}>TG 1234 AA • 32 450 km</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 8, background: C.greenSoft, color: C.green }}>
          <Calendar size={14} />
          <span style={{ fontSize: 12, fontWeight: 600 }}>Prochain entretien : 15 mars 2026</span>
        </div>
      </Card>
      <Card onClick={() => go("E10")}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: C.blueSoft, display: "flex", alignItems: "center", justifyContent: "center", color: C.blue }}>
            <CarFront size={26} />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Honda Civic 2019</div>
            <div style={{ fontSize: 12, color: C.textSec }}>TG 5678 BB • 87 200 km</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 8, background: C.redSoft, color: C.red }}>
          <AlertTriangle size={14} />
          <span style={{ fontSize: 12, fontWeight: 600 }}>Entretien en retard</span>
        </div>
      </Card>
      <Btn variant="outline" onClick={() => go("E11")} style={{ marginTop: 8 }}>+ AJOUTER UN VÉHICULE</Btn>
    </div>
    <BottomNav active="E09" go={go} />
  </div>
);
