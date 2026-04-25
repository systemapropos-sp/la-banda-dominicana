import { useState } from "react";
import { products, categories } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Flame, TrendingUp } from "lucide-react";

export default function MenuScreen() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addItem, items, updateQuantity } = useCart();

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const getItemQuantity = (id: string) => {
    return items.find((item) => item.id === id)?.quantity || 0;
  };

  return (
    <div className="h-full flex flex-col bg-[#F0F9FB]">
      {/* Categories */}
      <div className="px-5 pt-5 pb-3">
        <h2 className="text-xl font-bold text-[#003B5C] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Nuestro Menú
        </h2>
        <p className="text-xs text-slate-400 mb-3">Explora todos nuestros platillos</p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-[#003B5C] text-white shadow-md shadow-[#003B5C]/20"
                  : "bg-white text-slate-500 border border-slate-200 hover:border-[#003B5C]/30"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="grid grid-cols-2 gap-3 pt-2">
          {filteredProducts.map((product) => {
            const quantity = getItemQuantity(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col"
              >
                <div className="relative aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.popular && (
                    <div className="absolute top-2.5 left-2.5 bg-[#FF6B4A] text-white text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5 shadow-sm">
                      <TrendingUp className="w-2.5 h-2.5" />
                      Popular
                    </div>
                  )}
                  {product.spicy && (
                    <div className="absolute top-2.5 right-2.5 bg-orange-500 text-white text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5 shadow-sm">
                      <Flame className="w-2.5 h-2.5" />
                      Picante
                    </div>
                  )}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="font-semibold text-[#003B5C] text-[13px] leading-tight mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 leading-snug mb-2 line-clamp-2 flex-1">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-[#003B5C] text-sm">
                      ${product.price}
                    </span>
                    {quantity === 0 ? (
                      <Button
                        size="sm"
                        onClick={() => addItem(product)}
                        className="h-7 w-7 p-0 rounded-full bg-[#00A9A5] hover:bg-[#008B87] shadow-sm"
                      >
                        <Plus className="w-4 h-4 text-white" />
                      </Button>
                    ) : (
                      <div className="flex items-center gap-1 bg-[#00A9A5]/10 rounded-full px-1.5 py-1">
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="w-5 h-5 flex items-center justify-center rounded-full bg-white text-[#00A9A5] shadow-sm"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-[#003B5C] w-4 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="w-5 h-5 flex items-center justify-center rounded-full bg-white text-[#00A9A5] shadow-sm"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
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
