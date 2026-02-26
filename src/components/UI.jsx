import { CheckCircle, Circle, CircleDot, Eye, EyeOff, Calendar, AlertTriangle, FileText, ChevronRight, Check } from "lucide-react";
import { C } from "../theme";
import { useState } from "react";

export const Btn = ({ children, onClick, variant = "primary", style, disabled }) => {
  const styles = {
    primary: { background: `linear-gradient(135deg, ${C.accent}, #E85D1A)`, color: "#fff", boxShadow: `0 4px 20px ${C.accentGlow}` },
    secondary: { background: C.card, color: C.text, border: `1px solid ${C.border}` },
    outline: { background: "transparent", color: C.accent, border: `1px solid ${C.accent}` },
    ghost: { background: "transparent", color: C.textSec },
  };
  return (
    <button disabled={disabled} onClick={onClick} style={{ width: "100%", padding: "14px 20px", borderRadius: 12, border: "none", fontSize: 14, fontWeight: 700, letterSpacing: 0.5, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, transition: "all 0.2s", ...styles[variant], ...style }}>
      {children}
    </button>
  );
};

export const Input = ({ label, placeholder, type = "text", value, onChange, icon, prefix, required, style }) => (
  <div style={{ marginBottom: 16, ...style }}>
    {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6, letterSpacing: 0.3 }}>{label}{required && <span style={{ color: C.accent }}> *</span>}</label>}
    <div style={{ display: "flex", alignItems: "center", background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, overflow: "hidden" }}>
      {prefix && <span style={{ padding: "0 0 0 14px", color: C.textDim, fontSize: 14, whiteSpace: "nowrap" }}>{prefix}</span>}
      <input type={type} placeholder={placeholder} value={value || ""} onChange={e => onChange?.(e.target.value)} style={{ flex: 1, background: "transparent", border: "none", padding: "12px 14px", color: C.text, fontSize: 14, outline: "none", fontFamily: "inherit" }} />
      {icon && <span style={{ padding: "0 12px 0 0", color: C.textDim, cursor: "pointer", display: "flex" }}>{icon}</span>}
    </div>
  </div>
);

export const Select = ({ label, options, value, onChange, required }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSec, marginBottom: 6 }}>{label}{required && <span style={{ color: C.accent }}> *</span>}</label>}
    <select value={value || ""} onChange={e => onChange?.(e.target.value)} style={{ width: "100%", padding: "12px 14px", background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, color: value ? C.text : C.textDim, fontSize: 14, outline: "none", fontFamily: "inherit", appearance: "none", backgroundImage: "url(\"data:image/svg+xml;utf8,<svg fill='%2394A3B8' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: 18 }}>
      <option value="">Sélectionner</option>
      {options?.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

export const RadioGroup = ({ options, value, onChange }) => (
  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
    {options.map(o => (
      <button key={o} onClick={() => onChange?.(o)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 20, border: `1px solid ${value === o ? C.accent : C.border}`, background: value === o ? C.accentSoft : "transparent", color: value === o ? C.accent : C.textSec, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
        {value === o ? <CircleDot size={14} /> : <Circle size={14} />} {o}
      </button>
    ))}
  </div>
);

export const Card = ({ children, onClick, style }) => (
  <div onClick={onClick} style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16, marginBottom: 12, cursor: onClick ? "pointer" : "default", transition: "all 0.2s", ...style }}>{children}</div>
);

export const Badge = ({ children, color = C.green, bg }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, color, background: bg || `${color}18`, letterSpacing: 0.3 }}>{children}</span>
);

export const TimelineItem = ({ done, active, label, sub }) => (
  <div style={{ display: "flex", gap: 14, paddingBottom: 20, position: "relative" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 24, height: 24, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, background: done ? C.green : active ? C.accent : C.card, color: done || active ? "#fff" : C.textDim, border: !done && !active ? `2px solid ${C.border}` : "none", flexShrink: 0 }}>
        {done ? <Check size={14} /> : active ? <CircleDot size={14} /> : <Circle size={14} />}
      </div>
      <div style={{ width: 2, flex: 1, background: done ? C.green : C.border, marginTop: 4, minHeight: 16 }} />
    </div>
    <div style={{ paddingTop: 2 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: done || active ? C.text : C.textDim }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: C.textDim, marginTop: 2 }}>{sub}</div>}
    </div>
  </div>
);

export const Divider = ({ text }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
    <div style={{ flex: 1, height: 1, background: C.border }} />
    {text && <span style={{ fontSize: 12, color: C.textDim }}>{text}</span>}
    <div style={{ flex: 1, height: 1, background: C.border }} />
  </div>
);
