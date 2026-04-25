import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartScreen() {
  const { items, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 bg-[#F0F9FB]">
        <div className="w-20 h-20 bg-[#003B5C]/8 rounded-full flex items-center justify-center mb-5">
          <ShoppingBag className="w-9 h-9 text-[#003B5C]/40" />
        </div>
        <h2 className="text-xl font-bold text-[#003B5C] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Tu carrito está vacío
        </h2>
        <p className="text-sm text-slate-400 text-center max-w-[240px]">
          Explora el menú y agrega tus platillos favoritos del mar
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#F0F9FB]">
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#003B5C]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Tu Pedido
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">{items.length} productos en tu orden</p>
        </div>
        <button
          onClick={clearCart}
          className="text-red-500 text-xs font-semibold flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          Vaciar
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-4 no-scrollbar">
        <div className="space-y-3 pt-1">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-3.5 flex gap-3.5 shadow-sm border border-slate-100"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-[#003B5C] text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    ${item.price} c/u
                  </p>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1.5 bg-[#00A9A5]/10 rounded-full px-1.5 py-1">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[#00A9A5] shadow-sm"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-bold text-[#003B5C] w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[#00A9A5] shadow-sm"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-bold text-[#003B5C] text-sm">
                    ${item.price * item.quantity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="font-medium text-slate-700">${totalPrice}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Envío</span>
              <span className="font-semibold text-[#00A9A5]">Gratis</span>
            </div>
            <div className="border-t border-dashed border-slate-200 pt-2.5 flex justify-between font-bold text-[#003B5C] text-base">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="px-5 pb-6 pt-2 bg-gradient-to-t from-[#F0F9FB] via-[#F0F9FB] to-transparent">
        <Button className="w-full h-12 bg-[#FF6B4A] hover:bg-[#E55A3A] text-white font-bold rounded-xl text-sm shadow-lg shadow-[#FF6B4A]/25" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Confirmar Pedido
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
