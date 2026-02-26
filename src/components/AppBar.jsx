import { ArrowLeft } from "lucide-react";
import { C } from "../theme";

export const AppBar = ({ title, onBack, right, style }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px", borderBottom: `1px solid ${C.border}`, ...style }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {onBack && (
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.textSec, cursor: "pointer", padding: 0, display: "flex" }}>
          <ArrowLeft size={20} />
        </button>
      )}
      <span style={{ fontSize: 18, fontWeight: 700, color: C.text, letterSpacing: -0.3 }}>{title}</span>
    </div>
    {right && <div>{right}</div>}
  </div>
);
