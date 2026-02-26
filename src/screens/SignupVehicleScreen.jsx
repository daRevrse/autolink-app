import { useState } from "react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Input, Select, RadioGroup, Btn } from "../components/UI";

export const SignupVehicleScreen = ({ go }) => {
  const [fuel, setFuel] = useState("Essence");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Inscription - Véhicule" onBack={() => go("E03")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
        <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 3, borderRadius: 2, background: C.accent }} />
          <div style={{ flex: 1, height: 3, borderRadius: 2, background: C.accent }} />
        </div>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 20px" }}>Étape 2/2 — Mon véhicule</p>
        <Select label="Marque" options={["Toyota", "Honda", "Nissan", "Hyundai", "Mercedes", "BMW"]} required />
        <Select label="Modèle" options={["Corolla", "Camry", "RAV4", "Hilux", "Yaris"]} required />
        <Select label="Année" options={["2026", "2025", "2024", "2023", "2022", "2021", "2020"]} required />
        <Input label="Immatriculation" placeholder="TG 0000 AA" required />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6 }}>Type de carburant</label>
          <RadioGroup options={["Essence", "Diesel", "Hybride", "Électrique"]} value={fuel} onChange={setFuel} />
        </div>
        <Input label="Kilométrage actuel" placeholder="0 km" type="number" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
          <Btn onClick={() => go("E05")}>CRÉER MON COMPTE</Btn>
          <Btn variant="ghost" onClick={() => go("E05")}>Passer cette étape</Btn>
        </div>
      </div>
    </div>
  );
};
