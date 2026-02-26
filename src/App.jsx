import { useState, useRef } from "react";
import { C } from "./theme";

// Screens
import { SplashScreen } from "./screens/SplashScreen";
import { LoginScreen } from "./screens/LoginScreen";
import { SignupScreen } from "./screens/SignupScreen";
import { SignupVehicleScreen } from "./screens/SignupVehicleScreen";
import { ForgotPwdScreen } from "./screens/ForgotPwdScreen";
import { SignupSuccessScreen } from "./screens/SignupSuccessScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { EditProfileScreen } from "./screens/EditProfileScreen";
import { MyVehiclesScreen } from "./screens/MyVehiclesScreen";
import { VehicleDetailScreen } from "./screens/VehicleDetailScreen";
import { AddVehicleScreen } from "./screens/AddVehicleScreen";
import { VehiclesForSaleScreen } from "./screens/VehiclesForSaleScreen";
import { VehicleSheetScreen } from "./screens/VehicleSheetScreen";
import { PurchaseRequestScreen } from "./screens/PurchaseRequestScreen";
import { VehicleOrderTrackingScreen } from "./screens/VehicleOrderTrackingScreen";
import { PartsScreen } from "./screens/PartsScreen";
import { ProductDetailScreen } from "./screens/ProductDetailScreen";
import { CartScreen } from "./screens/CartScreen";
import { CheckoutScreen } from "./screens/CheckoutScreen";
import { OrderConfirmedScreen } from "./screens/OrderConfirmedScreen";
import { PartsOrderTrackingScreen } from "./screens/PartsOrderTrackingScreen";

const SCREENS = {
  E01: SplashScreen,
  E02: LoginScreen,
  E03: SignupScreen,
  E03b: SignupVehicleScreen,
  E04: ForgotPwdScreen,
  E05: SignupSuccessScreen,
  E06: HomeScreen,
  E07: ProfileScreen,
  E08: EditProfileScreen,
  E09: MyVehiclesScreen,
  E10: VehicleDetailScreen,
  E11: AddVehicleScreen,
  E12: VehiclesForSaleScreen,
  E13: VehicleSheetScreen,
  E14: PurchaseRequestScreen,
  E14b: VehicleOrderTrackingScreen,
  E15: PartsScreen,
  E16: ProductDetailScreen,
  E17: CartScreen,
  E18: CheckoutScreen,
  E19: OrderConfirmedScreen,
  E20: PartsOrderTrackingScreen,
};

const SCREEN_NAMES = {
  E01: "Splash Screen", E02: "Connexion", E03: "Inscription", E03b: "Inscription - Véhicule",
  E04: "Mot de passe oublié", E05: "Inscription réussie", E06: "Accueil", E07: "Mon Profil",
  E08: "Éditer le profil", E09: "Mes Véhicules", E10: "Détail Véhicule", E11: "Ajouter un véhicule",
  E12: "Véhicules à vendre", E13: "Fiche véhicule", E14: "Demande d'achat", E14b: "Suivi commande (Véhicule)",
  E15: "Pièces & Accessoires", E16: "Détail produit", E17: "Mon Panier", E18: "Finaliser la commande",
  E19: "Commande confirmée", E20: "Suivi commande (Pièces)",
};

function App() {
  const [screen, setScreen] = useState("E01");
  const [showNav, setShowNav] = useState(false);
  const screenRef = useRef(null);

  const go = (id) => {
    if (id === "notifs") return;
    setScreen(id);
    setShowNav(false);
    if (screenRef.current) screenRef.current.scrollTop = 0;
  };

  const CurrentScreen = SCREENS[screen];

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", minHeight: "100vh", background: "#060810", fontFamily: "'DM Sans', 'Segoe UI', system-ui, -apple-system, sans-serif", padding: "20px 12px" }}>
      {/* Screen navigator sidebar */}
      <div style={{ width: showNav ? 220 : 0, overflow: "hidden", transition: "width 0.3s ease", marginRight: showNav ? 16 : 0, flexShrink: 0 }}>
        <div style={{ width: 220, background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: "16px 0", maxHeight: "calc(100vh - 40px)", overflowY: "auto" }}>
          <div style={{ padding: "0 16px 12px", borderBottom: `1px solid ${C.border}`, marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.accent, letterSpacing: 1, textTransform: "uppercase" }}>Navigation</div>
          </div>
          {Object.entries(SCREEN_NAMES).map(([id, name]) => (
            <button key={id} onClick={() => go(id)} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 16px", background: screen === id ? C.accentSoft : "transparent", border: "none", color: screen === id ? C.accent : C.textSec, fontSize: 12, fontWeight: screen === id ? 700 : 500, cursor: "pointer", transition: "all 0.15s" }}>
              <span style={{ color: C.textDim, marginRight: 6, fontSize: 10 }}>{id}</span>{name}
            </button>
          ))}
        </div>
      </div>

      {/* Phone frame */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setShowNav(!showNav)} style={{ background: C.card, border: `1px solid ${C.border}`, color: C.textSec, padding: "8px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
            {showNav ? "✕ Fermer" : "☰ Écrans"}
          </button>
          <div style={{ fontSize: 12, color: C.textDim, fontWeight: 600 }}>
            <span style={{ color: C.accent }}>{screen}</span> — {SCREEN_NAMES[screen]}
          </div>
        </div>
        <div style={{ width: 390, height: 844, borderRadius: 44, background: C.bg, border: `3px solid #1E293B`, boxShadow: `0 0 0 1px rgba(255,255,255,0.05), 0 40px 100px rgba(0,0,0,0.5), 0 0 80px ${C.accentGlow}`, overflow: "hidden", position: "relative" }}>
          {/* Notch */}
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 160, height: 28, borderRadius: "0 0 20px 20px", background: "#000", zIndex: 10 }} />
          {/* Screen content */}
          <div ref={screenRef} style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <CurrentScreen go={go} />
          </div>
          {/* Home indicator */}
          <div style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", width: 130, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)" }} />
        </div>
      </div>
    </div>
  );
}

export default App;
