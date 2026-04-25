import { useState } from "react";
import { Home, UtensilsCrossed, Receipt, Menu, X, ShoppingBag, Minus, Plus, Trash2, ArrowRight, MapPin, Clock, Phone } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import HomeScreen from "@/sections/HomeScreen";
import MenuScreen from "@/sections/MenuScreen";
import OrdersScreen from "@/sections/OrdersScreen";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { items, totalItems, totalPrice, updateQuantity, removeItem } = useCart();

  const tabs = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "menu", label: "Menú", icon: UtensilsCrossed },
    { id: "orders", label: "Pedidos", icon: Receipt },
  ];

  const renderScreen = () => {
    switch (activeTab) {
      case "home": return <HomeScreen onNavigate={setActiveTab} />;
      case "menu": return <MenuScreen />;
      case "orders": return <OrdersScreen />;
      default: return <HomeScreen onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="h-screen w-full bg-[#FFF8F0] flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-40 px-5 pt-safe pt-4 pb-3 flex items-center justify-between">
        <button onClick={() => setDrawerOpen(true)} className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center shadow-sm">
          <Menu className="w-5 h-5 text-[#1B3A5F]" />
        </button>
        <h1 className="text-[#1B3A5F] font-bold text-lg tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>La Banda</h1>
        <button onClick={() => setCartOpen(true)} className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center shadow-sm relative">
          <ShoppingBag className="w-5 h-5 text-[#1B3A5F]" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#C0392B] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#FFF8F0]">
              {totalItems}
            </span>
          )}
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden pt-0">
        {renderScreen()}
      </div>

      {/* Bottom Navigation - minimal */}
      <nav className="bg-white/90 backdrop-blur-lg border-t border-[#1B3A5F]/10 px-4 pb-safe pt-2 shrink-0 z-30">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className="flex flex-col items-center gap-0.5 py-2 px-4 relative">
                <Icon className={`w-[18px] h-[18px] transition-all duration-200 ${isActive ? "text-[#C0392B] scale-110" : "text-slate-400"}`} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-[9px] font-medium transition-colors ${isActive ? "text-[#C0392B]" : "text-slate-400"}`}>{tab.label}</span>
                {isActive && <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-[3px] bg-[#C0392B] rounded-full" />}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Drawer Overlay */}
      {drawerOpen && (
        <div className="absolute inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="w-[72%] bg-[#1B3A5F] h-full shadow-2xl flex flex-col p-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-white font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>La Banda</h2>
              <button onClick={() => setDrawerOpen(false)} className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
            <nav className="space-y-1 flex-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setDrawerOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-white/15 text-white" : "text-white/60 hover:text-white hover:bg-white/10"}`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-white/15 space-y-3 text-xs text-white/60">
              <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Santo Domingo, RD</div>
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> +1 809 555 1234</div>
              <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Lun - Dom: 7am - 10pm</div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Bottom Sheet */}
      {cartOpen && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          <div className="flex-1 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="bg-[#FFF8F0] rounded-t-3xl shadow-2xl max-h-[75%] flex flex-col animate-slide-up">
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <div>
                <h3 className="text-[#1B3A5F] font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>Tu Pedido</h3>
                <p className="text-xs text-slate-400">{totalItems} artículos</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-2 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center py-10">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mb-3" />
                  <p className="text-sm text-slate-400">Tu carrito está vacío</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl p-3 flex gap-3 shadow-sm border border-slate-100">
                      <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <h4 className="font-semibold text-[#1B3A5F] text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>{item.name}</h4>
                          <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-[#1B3A5F]/5 rounded-full px-2 py-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white text-[#1B3A5F] shadow-sm"><Minus className="w-3 h-3" /></button>
                            <span className="text-xs font-bold text-[#1B3A5F] w-3 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white text-[#1B3A5F] shadow-sm"><Plus className="w-3 h-3" /></button>
                          </div>
                          <span className="font-bold text-[#1B3A5F] text-sm">${item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mt-2">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-slate-500"><span>Subtotal</span><span className="font-medium">${totalPrice}</span></div>
                      <div className="flex justify-between text-slate-500"><span>Envío</span><span className="text-[#D4A017] font-semibold">Gratis</span></div>
                      <div className="border-t border-dashed border-slate-200 pt-2 flex justify-between font-bold text-[#1B3A5F] text-base"><span>Total</span><span>${totalPrice}</span></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 pb-6 pt-2">
                <Button className="w-full h-12 bg-[#C0392B] hover:bg-[#A93226] text-white font-bold rounded-xl text-sm shadow-lg shadow-[#C0392B]/25">
                  Confirmar Pedido <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
