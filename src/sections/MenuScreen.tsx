import { useState } from "react";
import { products, categories } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Minus, Plus } from "lucide-react";

export default function MenuScreen() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addItem, items, updateQuantity } = useCart();

  const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);
  const getQty = (id: string) => items.find((i) => i.id === id)?.quantity || 0;

  return (
    <div className="h-full flex flex-col bg-[#FFF8F0]">
      <div className="px-5 pt-20 pb-3">
        <h2 className="text-xl font-bold text-[#1B3A5F]" style={{ fontFamily: 'Playfair Display, serif' }}>Nuestro Menú</h2>
        <p className="text-xs text-slate-400 mt-0.5">Tradición dominicana en cada bocado</p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === "all" ? "bg-[#1B3A5F] text-white shadow-md" : "bg-white text-slate-500 border border-slate-200"}`}
          >
            Todo
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat.id ? "bg-[#C0392B] text-white shadow-md shadow-[#C0392B]/20" : "bg-white text-slate-500 border border-slate-200"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="space-y-3 pt-1">
          {filtered.map((product) => {
            const qty = getQty(product.id);
            return (
              <div key={product.id} className="bg-white rounded-2xl p-3 flex gap-3 shadow-sm border border-slate-100">
                <img src={product.image} alt={product.name} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h3 className="font-semibold text-[#1B3A5F] text-[15px] leading-snug" style={{ fontFamily: 'Playfair Display, serif' }}>{product.name}</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2 mt-0.5">{product.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-[#1B3A5F] text-base">${product.price}</span>
                    {qty === 0 ? (
                      <button
                        onClick={() => addItem(product)}
                        className="h-8 px-4 bg-[#C0392B] hover:bg-[#A93226] text-white text-xs font-semibold rounded-full shadow-sm transition-colors"
                      >
                        Agregar
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 bg-[#1B3A5F]/5 rounded-full px-2 py-1">
                        <button onClick={() => updateQuantity(product.id, qty - 1)} className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[#1B3A5F] shadow-sm"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold text-[#1B3A5F] w-4 text-center">{qty}</span>
                        <button onClick={() => updateQuantity(product.id, qty + 1)} className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[#1B3A5F] shadow-sm"><Plus className="w-3 h-3" /></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
