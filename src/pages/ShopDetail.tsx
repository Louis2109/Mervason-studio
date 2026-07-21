import React from "react";
import { useNavigation } from "../context/NavigationContext";
import { getShopBySlug, getProductsByShopId } from "../data/mockData";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import * as Icons from "lucide-react";

export const ShopDetail: React.FC = () => {
  const { params, navigate } = useNavigation();
  const slug = params.slug;
  const shop = getShopBySlug(slug);
  const products = shop ? getProductsByShopId(shop.id) : [];

  if (!shop) {
    return (
      <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center flex flex-col items-center gap-4 max-w-md mx-auto my-12">
        <div className="h-12 w-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
          <Icons.XCircle className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Boutique introuvable</h3>
          <p className="text-xs text-gray-500 mt-1">
            Désolé, la boutique demandée n'existe pas ou a été suspendue temporairement.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => navigate("/")}>
          Retour à l'Accueil
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Shop Banner Header */}
      <section className="relative overflow-hidden bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10 text-center sm:text-left">
          {/* Shop Logo */}
          <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white border border-slate-800 overflow-hidden shrink-0 shadow-md">
            <img src={shop.logoUrl} alt={shop.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>

          {/* Shop Info details */}
          <div className="flex flex-col gap-3 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">{shop.name}</h1>
              <Badge variant="success" className="self-center sm:self-start text-[9px] px-2 py-0.5">
                Vendeur Vérifié
              </Badge>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
              {shop.description}
            </p>

            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-xs text-gray-400 font-semibold pt-1">
              <div className="flex items-center gap-1.5 text-orange-400">
                <Icons.Phone className="h-3.5 w-3.5" />
                <span>WhatsApp: {shop.whatsappNumber}</span>
              </div>
              <div className="h-1 w-1 bg-slate-700 rounded-full hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <Icons.ShoppingBag className="h-3.5 w-3.5" />
                <span>{products.length} Produit{products.length > 1 ? "s" : ""}</span>
              </div>
              <div className="h-1 w-1 bg-slate-700 rounded-full hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <Icons.CalendarDays className="h-3.5 w-3.5" />
                <span>Membre depuis 2026</span>
              </div>
            </div>
          </div>

          {/* Action Call Direct */}
          <Button
            variant="primary"
            size="sm"
            onClick={() => window.open(`https://wa.me/${shop.whatsappNumber.replace("+", "")}`, "_blank")}
            className="w-full sm:w-auto self-stretch sm:self-center font-bold bg-orange-500 hover:bg-orange-600 border-0 flex items-center justify-center gap-1.5 rounded-xl text-xs py-3 px-5 shadow-sm shrink-0"
          >
            <Icons.MessageCircleHeart className="h-4 w-4" />
            <span>Contacter le Vendeur</span>
          </Button>
        </div>
      </section>

      {/* Showcase Grid of products for this shop */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">Vitrine des Produits</h2>
          <p className="text-xs text-gray-500">Tous les produits en direct de {shop.name}</p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group cursor-pointer flex flex-col h-full overflow-hidden"
                onClick={() => navigate(`/products/${product.slug}`)}
              >
                {/* Image Container */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-50 mb-4">
                  <img
                    src={product.imageUrls[0]}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <Badge variant={product.stockStatus === "success" ? "success" : product.stockStatus === "warning" ? "warning" : "neutral"}>
                      {product.stockStatus === "success" ? "En stock" : product.stockStatus === "warning" ? "Stock Limité" : "Rupture"}
                    </Badge>
                  </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col flex-1 gap-2">
                  <h3 className="font-bold text-sm text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Price and Action */}
                  <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-semibold text-gray-400">Prix</span>
                      <span className="text-base font-black text-slate-900">
                        {product.price.toLocaleString()} FCFA
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" className="px-3 py-1.5 text-xs text-orange-500 font-bold bg-orange-50 hover:bg-orange-500 hover:text-white transition-all">
                      Commander &rarr;
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center flex flex-col items-center gap-4 max-w-sm mx-auto">
            <div className="h-12 w-12 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center">
              <Icons.ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Aucun produit en ligne</h3>
              <p className="text-xs text-gray-500 mt-1">
                Cette boutique n'a pas encore ajouté de produits au catalogue.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
