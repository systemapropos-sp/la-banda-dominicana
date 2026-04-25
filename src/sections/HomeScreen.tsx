import { products, categories } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Star, ChevronRight, Plus } from "lucide-react";

export default function HomeScreen({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { addItem } = useCart();
  const popular = products.filter((p) => p.popular);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#FFF8F0]">
      {/* Hero - Full bleed parallax feel */}
      <div className="relative h-64">
        <img src="/hero-bg.jpg" alt="La Banda" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A5F]/80 via-[#1B3A5F]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <span className="inline-block bg-[#C0392B] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Auténtico Sabor Dominicano
          </span>
          <h2 className="text-white font-bold text-2xl leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Sabores que<br/>saben a hogar
          </h2>
        </div>
      </div>

      <div className="px-5 pt-5 pb-28 space-y-6">
        {/* Categories as Stories */}
        <div>
          <h3 className="text-[#1B3A5F] font-bold text-base mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>Categorías</h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onNavigate("menu")}
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className="w-[72px] h-[72px] rounded-full overflow-hidden ring-2 ring-[#1B3A5F]/10 ring-offset-2 ring-offset-[#FFF8F0] hover:ring-[#C0392B]/40 transition-all">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-semibold text-slate-600">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Popular - Grid cards */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1B3A5F] font-bold text-base" style={{ fontFamily: 'Playfair Display, serif' }}>Más Populares</h3>
            <button onClick={() => onNavigate("menu")} className="text-xs text-[#C0392B] font-semibold flex items-center">
              Ver todo <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {popular.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => addItem(product)}
                    className="absolute bottom-2 right-2 w-8 h-8 bg-[#C0392B] hover:bg-[#A93226] rounded-full flex items-center justify-center shadow-lg shadow-[#C0392B]/30 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="font-semibold text-[#1B3A5F] text-sm leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>{product.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-[#1B3A5F]">${product.price}</span>
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-[#D4A017] fill-[#D4A017]" />
                      <span className="text-[10px] text-slate-400 font-medium">4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-[#1B3A5F] rounded-2xl p-5 text-white">
          <h4 className="font-bold text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Envío Gratis</h4>
          <p className="text-xs text-white/70 mb-3">En pedidos mayores a $300 RD</p>
          <Button onClick={() => onNavigate("menu")} className="h-9 px-4 bg-[#C0392B] hover:bg-[#A93226] text-white text-xs font-semibold rounded-full">
            Ordenar Ahora <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
