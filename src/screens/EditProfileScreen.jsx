import { useState } from "react";
import { Check } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Input, RadioGroup, Btn } from "../components/UI";

export const EditProfileScreen = ({ go }) => {
  const [gender, setGender] = useState("Homme");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar 
        title="Éditer le profil" 
        onBack={() => go("E07")} 
        right={
          <button onClick={() => go("E07")} style={{ background: "none", border: "none", color: C.green, fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            <Check size={16} /> Sauver
          </button>
        } 
      />
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px 32px" }}>
        <Input label="Nom" value="DUPONT" onChange={() => {}} />
        <Input label="Prénom" value="Jean" onChange={() => {}} />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6 }}>Sexe</label>
          <RadioGroup options={["Homme", "Femme", "Autre"]} value={gender} onChange={setGender} />
        </div>
        <Input label="Email" value="jean.dupont@email.com" onChange={() => {}} type="email" />
        <Input label="Téléphone" value="90 XX XX XX" prefix="+228" onChange={() => {}} />
        <Input label="Adresse" value="Lomé, Togo" onChange={() => {}} />
        <Input label="CIN / Passeport" value="XXXXXXXX" onChange={() => {}} />
        <Btn onClick={() => go("E07")} style={{ marginTop: 8 }}>SAUVEGARDER</Btn>
      </div>
    </div>
  );
};
