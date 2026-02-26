import { Lock } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { AppBar } from "../components/AppBar";
import { Input, Btn } from "../components/UI";

export const ForgotPwdScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <AppBar title="Mot de passe oublié" onBack={() => go("E02")} />
    <div style={{ flex: 1, padding: "40px 24px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: C.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, color: C.accent }}>
        <Lock size={32} />
      </div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.text, margin: "0 0 8px", textAlign: "center" }}>Réinitialiser votre mot de passe</h2>
      <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 32px", textAlign: "center", lineHeight: 1.5 }}>Entrez votre adresse email pour recevoir un lien de réinitialisation.</p>
      <div style={{ width: "100%" }}>
        <Input label="Adresse email" placeholder="votre@email.com" type="email" />
        <Btn onClick={() => go("E02")}>ENVOYER LE LIEN</Btn>
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button onClick={() => go("E02")} style={{ background: "none", border: "none", color: C.accent, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Retour à la connexion</button>
        </div>
      </div>
    </div>
  </div>
);
