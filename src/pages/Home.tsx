import React, { useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { mockCategories, getAllProductsWithShop } from "../data/mockData";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import * as Icons from "lucide-react";

export const Home: React.FC = () => {
  const { navigate } = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const products = getAllProductsWithShop().filter((p) => p.isFeatured);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/products");
    }
  };

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white rounded-3xl px-6 py-12 md:px-12 md:py-20 shadow-xl">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-800/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex self-center items-center gap-2 bg-slate-800/80 border border-slate-700 px-4 py-1.5 rounded-full text-xs font-semibold text-orange-400">
            <Icons.Zap className="h-3.5 w-3.5 animate-bounce" />
            <span>Mervason Faster Delivery MVP</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Vos produits préférés livrés <span className="text-orange-500">en un temps record</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Trouvez des produits authentiques de vendeurs vérifiés au Cameroun. 
            Pas de paniers complexes : commandez directement par WhatsApp avec notre tunnel express.
          </p>

          {/* Direct Search Bar */}
          <form onSubmit={handleSearchSubmit} className="mt-4 max-w-xl mx-auto w-full flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Que recherchez-vous aujourd'hui ? (iPhone, TV, Robe...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-gray-900 placeholder-gray-400 rounded-xl pl-11 pr-4 py-3 text-sm border-0 focus:ring-2 focus:ring-orange-500 outline-none shadow-inner"
              />
            </div>
            <Button type="submit" variant="primary" size="md" className="sm:w-auto shrink-0 py-3">
              Rechercher
            </Button>
          </form>

          {/* Core Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-6 pt-6 border-t border-slate-800 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <Icons.ShieldCheck className="h-4 w-4 text-orange-500" />
              <span>Vendeurs 100% Vérifiés</span>
            </div>
            <div className="flex items-center gap-2">
              <Icons.MessageSquareCode className="h-4 w-4 text-orange-500" />
              <span>Commande Directe WhatsApp</span>
            </div>
            <div className="flex items-center gap-2">
              <Icons.Truck className="h-4 w-4 text-orange-500" />
              <span>Livraison Ultra Rapide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Horizontal scrolling or grid */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Catégories Phares</h2>
            <p className="text-xs text-gray-500">Parcourez nos univers de produits sélectionnés</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/products")} className="text-orange-500 font-bold">
            Tout voir &rarr;
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {mockCategories.map((cat) => {
            // Dynamically resolve icon from string
            const IconComponent = (Icons as any)[cat.iconName] || Icons.HelpCircle;
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/products?category=${cat.id}`)}
                className="flex flex-col items-center justify-center p-5 bg-white border border-gray-100 rounded-2xl hover:border-orange-500/40 hover:shadow-md transition-all duration-300 group cursor-pointer text-center"
              >
                <div className="h-10 w-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-3 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-gray-800 tracking-tight group-hover:text-orange-600 transition-colors">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Produits Récents & Mis en Avant</h2>
            <p className="text-xs text-gray-500">Sélection exclusive de nos meilleurs marchands du jour</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate("/products")} className="rounded-xl">
            Voir le Catalogue
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer flex flex-col h-full overflow-hidden"
              onClick={() => navigate(`/products/${product.slug}`)}
            >
              {/* Product Image Panel */}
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
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-500">
                  {product.shopName}
                </span>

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
      </section>

      {/* Seller Call to Action */}
      <section className="bg-orange-50 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-orange-100">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Vous vendez des produits à Douala, Yaoundé ou partout au Cameroun ?
          </h2>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
            Créez votre boutique gratuitement en 2 minutes. Importez vos produits, configurez votre numéro WhatsApp et recevez directement les commandes des clients sur votre téléphone !
          </p>
        </div>
        <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Button variant="secondary" size="md" onClick={() => navigate("/auth/register")} className="w-full sm:w-auto justify-center">
            Créer ma boutique
          </Button>
          <Button variant="outline" size="md" onClick={() => navigate("/auth/login")} className="w-full sm:w-auto bg-white justify-center">
            Me connecter
          </Button>
        </div>
      </section>
    </div>
  );
};
