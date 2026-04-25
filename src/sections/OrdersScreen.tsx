import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Receipt, Clock, CheckCircle, ShoppingBag, Package } from "lucide-react";

interface Order {
  id: string;
  date: string;
  items: number;
  total: number;
  status: "pending" | "ready" | "delivered";
}

export default function OrdersScreen() {
  const [orders] = useState<Order[]>([
    {
      id: "ORD-001",
      date: "Hoy, 14:30",
      items: 3,
      total: 320,
      status: "ready",
    },
    {
      id: "ORD-002",
      date: "Ayer, 19:15",
      items: 2,
      total: 195,
      status: "delivered",
    },
    {
      id: "ORD-003",
      date: "24 Abr, 12:45",
      items: 5,
      total: 485,
      status: "delivered",
    },
  ]);

  const getStatusConfig = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return {
          label: "En preparación",
          color: "text-orange-600",
          bg: "bg-orange-50",
          icon: Clock,
        };
      case "ready":
        return {
          label: "Listo para recoger",
          color: "text-[#00A9A5]",
          bg: "bg-[#00A9A5]/10",
          icon: Package,
        };
      case "delivered":
        return {
          label: "Entregado",
          color: "text-green-600",
          bg: "bg-green-50",
          icon: CheckCircle,
        };
    }
  };

  if (orders.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 bg-[#F0F9FB]">
        <div className="w-20 h-20 bg-[#003B5C]/8 rounded-full flex items-center justify-center mb-5">
          <Receipt className="w-9 h-9 text-[#003B5C]/40" />
        </div>
        <h2 className="text-xl font-bold text-[#003B5C] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Sin pedidos aún
        </h2>
        <p className="text-sm text-slate-400 text-center">
          Tus pedidos aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#F0F9FB]">
      <div className="px-5 pt-5 pb-3">
        <h2 className="text-xl font-bold text-[#003B5C]" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Mis Pedidos
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">Historial de tus pedidos en Fishmine</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="space-y-3 pt-1">
          {orders.map((order) => {
            const config = getStatusConfig(order.status);
            const StatusIcon = config.icon;
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-[#003B5C]/8 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-[#003B5C]" />
                    </div>
                    <span className="font-bold text-[#003B5C] text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {order.id}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{order.date}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-slate-400">{order.items} artículos</span>
                    <span className="mx-1.5 text-slate-300">•</span>
                    <span className="font-bold text-[#003B5C]">
                      ${order.total}
                    </span>
                  </div>
                  <div
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${config.bg}`}
                  >
                    <StatusIcon className={`w-3 h-3 ${config.color}`} />
                    <span className={`text-[10px] font-semibold ${config.color}`}>
                      {config.label}
                    </span>
                  </div>
                </div>

                {order.status === "ready" && (
                  <Button className="w-full mt-3 h-9 bg-[#00A9A5] hover:bg-[#008B87] text-white text-xs rounded-xl font-semibold">
                    Ver detalles
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
