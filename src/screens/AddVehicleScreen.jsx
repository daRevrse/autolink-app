import { useState } from "react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Input, Select, RadioGroup, Btn } from "../components/UI";

export const AddVehicleScreen = ({ go }) => {
  const [fuel, setFuel] = useState("");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Ajouter un véhicule" onBack={() => go("E09")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
        <Select label="Marque" options={["Toyota", "Honda", "Nissan", "Hyundai", "Mercedes", "BMW"]} required />
        <Select label="Modèle" options={["Corolla", "Camry", "RAV4", "Hilux", "Civic"]} required />
        <Select label="Année" options={["2026", "2025", "2024", "2023", "2022", "2021"]} required />
        <Input label="Immatriculation" placeholder="TG 0000 AA" required />
        <Input label="N° de châssis" placeholder="VIN / Châssis" />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6 }}>Type de carburant <span style={{ color: C.accent }}>*</span></label>
          <RadioGroup options={["Essence", "Diesel", "Hybride", "Électrique"]} value={fuel} onChange={setFuel} />
        </div>
        <Input label="Kilométrage actuel" placeholder="0 km" type="number" required />
        <Input label="Couleur" placeholder="Couleur du véhicule" />
        <Btn onClick={() => go("E09")}>ENREGISTRER LE VÉHICULE</Btn>
      </div>
    </div>
  );
};
