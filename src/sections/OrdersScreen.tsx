import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle, Package, ShoppingBag } from "lucide-react";

interface Order {
  id: string;
  date: string;
  items: number;
  total: number;
  status: "pending" | "ready" | "delivered";
}

export default function OrdersScreen() {
  const [orders] = useState<Order[]>([
    { id: "ORD-001", date: "Hoy, 12:30", items: 3, total: 460, status: "ready" },
    { id: "ORD-002", date: "Ayer, 20:00", items: 2, total: 280, status: "delivered" },
    { id: "ORD-003", date: "25 Abr, 13:15", items: 4, total: 580, status: "delivered" },
  ]);

  const getConfig = (status: Order["status"]) => {
    switch (status) {
      case "pending": return { label: "En cocina", color: "text-orange-600", bg: "bg-orange-50", icon: Clock };
      case "ready": return { label: "Listo", color: "text-[#D4A017]", bg: "bg-[#D4A017]/10", icon: Package };
      case "delivered": return { label: "Entregado", color: "text-green-600", bg: "bg-green-50", icon: CheckCircle };
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#FFF8F0]">
      <div className="px-5 pt-20 pb-3">
        <h2 className="text-xl font-bold text-[#1B3A5F]" style={{ fontFamily: 'Playfair Display, serif' }}>Mis Pedidos</h2>
        <p className="text-xs text-slate-400 mt-0.5">Historial de órdenes</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="space-y-3 pt-1">
          {orders.map((order) => {
            const config = getConfig(order.status);
            const Icon = config.icon;
            return (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 bg-[#1B3A5F]/8 rounded-xl flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-[#1B3A5F]" />
                    </div>
                    <span className="font-bold text-[#1B3A5F] text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>{order.id}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{order.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{order.items} artículos • <span className="font-bold text-[#1B3A5F]">${order.total}</span></span>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${config.bg}`}>
                    <Icon className={`w-3 h-3 ${config.color}`} />
                    <span className={`text-[10px] font-semibold ${config.color}`}>{config.label}</span>
                  </div>
                </div>
                {order.status === "ready" && (
                  <Button className="w-full mt-3 h-9 bg-[#D4A017] hover:bg-[#B8920F] text-white text-xs rounded-xl font-semibold">Ver detalles</Button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
