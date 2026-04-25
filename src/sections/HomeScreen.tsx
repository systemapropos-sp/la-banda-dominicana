import { products } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Star, ChevronRight, Plus, Flame, TrendingUp } from "lucide-react";

export default function HomeScreen({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { addItem } = useCart();
  const popularProducts = products.filter((p) => p.popular).slice(0, 4);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#F0F9FB]">
      {/* Hero Banner */}
      <div className="relative h-52 overflow-hidden">
        <img
          src="/hero-bg.jpg"
          alt="Fishmine"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#003B5C]/90 via-[#003B5C]/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <img src="/logo.png" alt="Fishmine" className="w-7 h-7 object-contain" />
            </div>
            <div>
              <h1 className="text-white font-bold text-xl tracking-tight leading-none" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Fishmine
              </h1>
            </div>
          </div>
          <p className="text-white/70 text-sm font-light leading-relaxed">
            Pescado fresco, preparado al momento
          </p>
        </div>
      </div>

      <div className="px-5 pt-5 pb-28 space-y-6">
        {/* Info Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
            <div className="w-9 h-9 bg-[#00A9A5]/10 rounded-xl flex items-center justify-center">
              <Clock className="w-4 h-4 text-[#00A9A5]" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium leading-tight">Tiempo</p>
              <p className="text-xs text-slate-700 font-semibold mt-0.5">15-25 min</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
            <div className="w-9 h-9 bg-[#FF6B4A]/10 rounded-xl flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#FF6B4A]" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium leading-tight">Envío</p>
              <p className="text-xs text-slate-700 font-semibold mt-0.5">Gratis</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
            <div className="w-9 h-9 bg-yellow-500/10 rounded-xl flex items-center justify-center">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium leading-tight">Rating</p>
              <p className="text-xs text-slate-700 font-semibold mt-0.5">4.8 ★</p>
            </div>
          </div>
        </div>

        {/* Popular Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#003B5C]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Más Populares
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Los favoritos de nuestros clientes</p>
            </div>
            <button
              onClick={() => onNavigate("menu")}
              className="text-xs text-[#00A9A5] font-semibold flex items-center gap-0.5 hover:text-[#008B87] transition-colors"
            >
              Ver todo
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {popularProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-3.5 flex gap-3.5 shadow-sm border border-slate-100/80"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="relative shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  {product.spicy && (
                    <div className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                      <Flame className="w-2.5 h-2.5 inline" />
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <h3 className="font-semibold text-[#003B5C] text-[15px] leading-snug" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {product.name}
                      </h3>
                      {product.popular && (
                        <TrendingUp className="w-3.5 h-3.5 text-[#FF6B4A] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-[#003B5C] text-base">
                      ${product.price}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => addItem(product)}
                      className="h-8 px-4 rounded-full bg-[#FF6B4A] hover:bg-[#E55A3A] text-white text-xs font-semibold shadow-md shadow-[#FF6B4A]/25"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1" />
                      Agregar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100/80">
          <h3 className="font-bold text-[#003B5C] text-sm mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Información del local
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#00A9A5]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#00A9A5]" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Dirección</p>
                <p className="text-sm text-slate-700">Calle del Mar 123, Centro</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#00A9A5]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#00A9A5]" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Teléfono</p>
                <p className="text-sm text-slate-700">+52 555 123 4567</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#00A9A5]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-[#00A9A5]" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Horario</p>
                <p className="text-sm text-slate-700">Lun - Dom: 10:00 - 22:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
