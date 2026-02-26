import { BatteryFull, Signal } from "lucide-react";
import { C } from "../theme";

export const StatusBar = () => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 20px 4px", fontSize: 12, fontWeight: 600, color: C.textSec }}>
    <span>9:41</span>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <Signal size={14} />
      <span>100%</span>
      <BatteryFull size={14} />
    </div>
  </div>
);
