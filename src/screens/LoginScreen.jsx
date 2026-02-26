import { useState } from "react";
import { CarFront, Lock, Eye, EyeOff } from "lucide-react";
import { C } from "../theme";
import { StatusBar } from "../components/StatusBar";
import { Input, Btn, Divider } from "../components/UI";

export const LoginScreen = ({ go }) => {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, ${C.accent}, #E85D1A)`, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: `0 12px 40px ${C.accentGlow}`, marginBottom: 16 }}>
            <CarFront size={32} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>Connexion</h2>
          <p style={{ fontSize: 13, color: C.textSec, margin: 0 }}>Accédez à votre garage digital</p>
        </div>
        <Input label="Adresse email" placeholder="votre@email.com" type="email" value={email} onChange={setEmail} />
        <Input label="Mot de passe" placeholder="••••••••" type={showPwd ? "text" : "password"} value={pwd} onChange={setPwd} icon={
          <button onClick={() => setShowPwd(!showPwd)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", display: "flex", padding: 0 }}>
            {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        } />
        <div style={{ textAlign: "right", marginTop: -8, marginBottom: 20 }}>
          <button onClick={() => go("E04")} style={{ background: "none", border: "none", color: C.accent, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Mot de passe oublié ?</button>
        </div>
        <Btn onClick={() => go("E06")}>SE CONNECTER</Btn>
        <Divider text="ou" />
        <Btn variant="secondary" onClick={() => go("E06")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Lock size={16} /> Connexion biométrique
        </Btn>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <span style={{ fontSize: 13, color: C.textSec }}>Pas de compte ? </span>
          <button onClick={() => go("E03")} style={{ background: "none", border: "none", color: C.accent, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>S'inscrire</button>
        </div>
      </div>
    </div>
  );
};
