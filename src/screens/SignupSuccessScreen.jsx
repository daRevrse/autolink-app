import { CheckCircle } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { Btn } from "../components/UI";

export const SignupSuccessScreen = ({ go }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <StatusBar />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", background: `radial-gradient(ellipse at 50% 40%, rgba(45,212,160,0.08), transparent 70%)` }}>
      <div style={{ width: 88, height: 88, borderRadius: "50%", background: C.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, border: `3px solid ${C.green}`, animation: "scaleIn 0.5s ease", color: C.green }}>
        <CheckCircle size={40} />
      </div>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: C.text, margin: "0 0 10px" }}>Bienvenue chez AutoLink !</h2>
      <p style={{ fontSize: 14, color: C.textSec, margin: "0 0 6px", textAlign: "center" }}>Votre compte a été créé avec succès.</p>
      <p style={{ fontSize: 13, color: C.textDim, margin: "0 0 40px" }}>Un email de confirmation a été envoyé.</p>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
        <Btn onClick={() => go("E06")}>ACCÉDER À L'APPLICATION</Btn>
        <Btn variant="secondary" onClick={() => go("E07")}>COMPLÉTER MON PROFIL</Btn>
      </div>
      <style>{`@keyframes scaleIn { 0% { transform: scale(0); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }`}</style>
    </div>
  </div>
);
