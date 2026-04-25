import { useState } from "react";
import { Home, UtensilsCrossed, ShoppingCart, Receipt } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import HomeScreen from "@/sections/HomeScreen";
import MenuScreen from "@/sections/MenuScreen";
import CartScreen from "@/sections/CartScreen";
import OrdersScreen from "@/sections/OrdersScreen";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const { totalItems } = useCart();

  const tabs = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "menu", label: "Menú", icon: UtensilsCrossed },
    { id: "cart", label: "Carrito", icon: ShoppingCart },
    { id: "orders", label: "Pedidos", icon: Receipt },
  ];

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen onNavigate={setActiveTab} />;
      case "menu":
        return <MenuScreen />;
      case "cart":
        return <CartScreen />;
      case "orders":
        return <OrdersScreen />;
      default:
        return <HomeScreen onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="h-screen w-full bg-slate-100 flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white/90 backdrop-blur-lg border-t border-slate-100 px-2 pb-safe pt-2 shrink-0 z-50">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center gap-0.5 py-2 px-3 relative min-w-[64px]"
              >
                <div className="relative">
                  <Icon
                    className={`w-[18px] h-[18px] transition-all duration-200 ${
                      isActive ? "text-[#FF6B4A] scale-110" : "text-slate-400"
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {tab.id === "cart" && totalItems > 0 && (
                    <span className="absolute -top-2 -right-2.5 bg-[#FF6B4A] text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[9px] font-medium transition-colors duration-200 ${
                    isActive ? "text-[#FF6B4A]" : "text-slate-400"
                  }`}
                >
                  {tab.label}
                </span>
                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-[#FF6B4A] rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
