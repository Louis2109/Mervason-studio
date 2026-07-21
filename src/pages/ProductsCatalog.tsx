import React, { useState, useEffect } from "react";
import { useNavigation } from "../context/NavigationContext";
import { mockCategories, getAllProductsWithShop } from "../data/mockData";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import * as Icons from "lucide-react";

export const ProductsCatalog: React.FC = () => {
  const { currentPath, navigate } = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Parse query parameters from hash path if they exist
  useEffect(() => {
    // e.g. path is "/products?search=xyz" or "/products?category=abc"
    const urlParts = currentPath.split("?");
    if (urlParts.length > 1) {
      const queryStr = urlParts[1];
      const params = new URLSearchParams(queryStr);
      
      const searchParam = params.get("search");
      const categoryParam = params.get("category");
      
      if (searchParam) {
        setSearchQuery(searchParam);
      }
      if (categoryParam) {
        setSelectedCategory(categoryParam);
      }
    } else {
      // Clear filters if entering catalog normally without query params
      // but only if the raw path is exactly "/products" and not triggered by user interaction
    }
  }, [currentPath]);

  const products = getAllProductsWithShop();

  // Apply filters dynamically
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shopName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = !selectedCategory || product.categoryId === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    navigate("/products");
  };

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Catalogue Global</h1>
        <p className="text-xs text-gray-500">Découvrez l'ensemble de nos offres exclusives à livraison directe</p>
      </div>

      {/* Filter and Search Bar Panel */}
      <div className="bg-white p-4 border border-gray-100 rounded-2xl flex flex-col gap-4 shadow-sm">
        {/* Search Input */}
        <div className="relative">
          <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Rechercher par produit, marque ou boutique..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 text-slate-900 placeholder-gray-400 rounded-xl pl-11 pr-4 py-2.5 text-sm border border-transparent focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <Icons.X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Horizontal Scroll Categories Chips */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Filtrer par catégorie</span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setSelectedCategory(null);
                // maintain search query but remove category from url
                if (searchQuery) {
                  navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
                } else {
                  navigate("/products");
                }
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                !selectedCategory
                  ? "bg-orange-500 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Tous les produits
            </button>

            {mockCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  // maintain search query in url
                  if (searchQuery) {
                    navigate(`/products?category=${cat.id}&search=${encodeURIComponent(searchQuery)}`);
                  } else {
                    navigate(`/products?category=${cat.id}`);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? "bg-orange-500 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filter Stats / Clear action */}
        {(selectedCategory || searchQuery) && (
          <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-xs">
            <span className="text-gray-500 font-medium">
              {filteredProducts.length} produit{filteredProducts.length > 1 ? "s" : ""} trouvé{filteredProducts.length > 1 ? "s" : ""}
            </span>
            <button onClick={clearFilters} className="text-orange-500 font-bold hover:underline flex items-center gap-1">
              <Icons.RotateCcw className="h-3 w-3" />
              Réinitialiser
            </button>
          </div>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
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
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-500">
                    {product.shopName}
                  </span>
                </div>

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
        <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center flex flex-col items-center gap-4 max-w-md mx-auto">
          <div className="h-12 w-12 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center">
            <Icons.AlertCircle className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Aucun produit trouvé</h3>
            <p className="text-xs text-gray-500 mt-1">
              Nous n'avons trouvé aucun produit correspondant à vos filtres de recherche actuels.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={clearFilters}>
            Réinitialiser les filtres
          </Button>
        </div>
      )}
    </div>
  );
};
