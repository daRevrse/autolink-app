import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Input, RadioGroup, Btn } from "../components/UI";

export const SignupScreen = ({ go }) => {
  const [gender, setGender] = useState("Homme");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <AppBar title="Inscription" onBack={() => go("E02")} />
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 32px" }}>
        <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 3, borderRadius: 2, background: C.accent }} />
          <div style={{ flex: 1, height: 3, borderRadius: 2, background: C.border }} />
        </div>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 20px" }}>Étape 1/2 — Informations personnelles</p>
        <Input label="Nom" placeholder="Votre nom" required />
        <Input label="Prénom" placeholder="Votre prénom" required />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6 }}>Sexe</label>
          <RadioGroup options={["Homme", "Femme", "Autre"]} value={gender} onChange={setGender} />
        </div>
        <Input label="Email" placeholder="votre@email.com" type="email" required />
        <Input label="Téléphone" placeholder="XX XX XX XX" prefix="+228" required />
        <Input label="Mot de passe" placeholder="••••••••" type="password" required />
        <Input label="Confirmer le mot de passe" placeholder="••••••••" type="password" required />
        <div style={{ marginTop: 8 }}>
          <Btn onClick={() => go("E03b")}>CONTINUER →</Btn>
        </div>
      </div>
    </div>
  );
};
