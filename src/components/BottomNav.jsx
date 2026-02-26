import { Home, CarFront, Bell, User } from "lucide-react";
import { C } from "../theme";

export const BottomNav = ({ active, go }) => {
  const items = [
    { id: "E06", icon: <Home size={20} />, label: "Accueil" },
    { id: "E09", icon: <CarFront size={20} />, label: "Véhicules" },
    { id: "notifs", icon: <Bell size={20} />, label: "Notifs" },
    { id: "E07", icon: <User size={20} />, label: "Profil" },
  ];
  return (
    <div style={{ display: "flex", borderTop: `1px solid ${C.border}`, background: C.glass, backdropFilter: "blur(20px)", position: "sticky", bottom: 0 }}>
      {items.map(it => (
        <button key={it.id} onClick={() => go(it.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "10px 0 8px", background: "none", border: "none", cursor: "pointer", color: active === it.id ? C.accent : C.textDim, transition: "color 0.2s" }}>
          {it.icon}
          <span style={{ fontSize: 10, fontWeight: 600 }}>{it.label}</span>
          {active === it.id && <div style={{ width: 20, height: 2, borderRadius: 1, background: C.accent, marginTop: 2 }} />}
        </button>
      ))}
    </div>
  );
};
