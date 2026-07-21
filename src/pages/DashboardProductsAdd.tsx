import React, { useEffect, useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input, Select, TextArea } from "../components/ui/input";
import { addProduct, mockCategories } from "../data/mockData";
import { Product } from "../types";
import * as Icons from "lucide-react";

export const DashboardProductsAdd: React.FC = () => {
  const { navigate } = useNavigation();
  const [fullname, setFullname] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopSlug, setShopSlug] = useState("");

  const [prodName, setProdName] = useState("");
  const [categoryId, setCategoryId] = useState("electronique");
  const [price, setPrice] = useState("");
  const [stockStatus, setStockStatus] = useState<"success" | "warning" | "neutral">("success");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setFullname(localStorage.getItem("mervason_user_fullname") || "Nkenfack Lando Loïc");
    setShopName(localStorage.getItem("mervason_shop_name") || "ElectroTech Cameroun");
    setShopSlug(localStorage.getItem("mervason_shop_slug") || "electrotech");
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!prodName.trim() || !price.trim() || !imageUrl.trim() || !description.trim()) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    const priceNum = parseInt(price.replace(/\D/g, ""), 10);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError("Le prix doit être un nombre positif valide.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      
      const newProductSlug = prodName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

      const shopId = shopName === "ElectroTech Cameroun" ? "shop-electrotech" : "shop-mervasonfashion";

      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        shopId: shopId,
        name: prodName.trim(),
        slug: `${newProductSlug}-${Date.now().toString().slice(-4)}`,
        description: description.trim(),
        price: priceNum,
        categoryId: categoryId,
        imageUrls: [imageUrl.trim()],
        stockStatus: stockStatus,
        isFeatured: false,
        createdAt: new Date().toISOString(),
      };

      addProduct(newProduct);
      navigate("/dashboard/products");
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/auth/login");
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 pb-16">
      {/* Sidebar Layout */}
      <aside className="w-full md:w-64 shrink-0 flex flex-col gap-3">
        <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-800 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-orange-500 rounded-xl flex items-center justify-center font-bold text-white uppercase text-sm">
              {shopName.substring(0, 2)}
            </div>
            <div className="truncate">
              <h3 className="font-extrabold text-sm truncate leading-tight">{shopName}</h3>
              <p className="text-[10px] text-gray-400 font-semibold truncate mt-0.5">{fullname}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-4 flex flex-col gap-1 shadow-sm">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-slate-50 hover:text-gray-950 cursor-pointer text-left w-full transition-all"
          >
            <Icons.LayoutDashboard className="h-4 w-4" />
            <span>Vue d'ensemble</span>
          </button>

          <button
            onClick={() => navigate("/dashboard/products")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-600 cursor-pointer text-left w-full transition-all"
          >
            <Icons.ShoppingBag className="h-4 w-4" />
            <span>Mes Produits</span>
          </button>

          <button
            onClick={() => navigate("/dashboard/settings")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-slate-50 hover:text-gray-950 cursor-pointer text-left w-full transition-all"
          >
            <Icons.Settings className="h-4 w-4" />
            <span>Ma Boutique</span>
          </button>

          <button
            onClick={() => navigate(`/shop/${shopSlug}`)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-slate-50 hover:text-gray-950 cursor-pointer text-left w-full transition-all"
          >
            <Icons.ExternalLink className="h-4 w-4" />
            <span>Ma Vitrine Publique</span>
          </button>

          <div className="h-px bg-gray-100 my-2" />

          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 cursor-pointer text-left w-full transition-all"
          >
            <Icons.LogOut className="h-4 w-4" />
            <span>Se déconnecter</span>
          </button>
        </div>
      </aside>

      {/* Product Add Form */}
      <main className="flex-1 flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate("/dashboard/products")} className="text-gray-400 hover:text-slate-900 transition-colors p-1">
            <Icons.ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Ajouter un produit</h1>
            <p className="text-xs text-gray-500">Mettez en vente un nouvel article sur la marketplace</p>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-xs text-red-500 font-bold bg-red-50 border border-red-100 p-3 rounded-xl">
            <Icons.AlertTriangle className="h-4 w-4 text-red-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nom du Produit *"
              placeholder="Ex: Smart TV LG 43 pouces"
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              disabled={loading}
            />

            <Select
              label="Catégorie *"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              disabled={loading}
              options={mockCategories.map((c) => ({ value: c.id, label: c.name }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              type="text"
              label="Prix de vente (en FCFA) *"
              placeholder="Ex: 220000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              disabled={loading}
            />

            <Select
              label="Statut du Stock *"
              value={stockStatus}
              onChange={(e) => setStockStatus(e.target.value as any)}
              disabled={loading}
              options={[
                { value: "success", label: "En Stock / Immédiat" },
                { value: "warning", label: "Stock Limité" },
                { value: "neutral", label: "Rupture de Stock" }
              ]}
            />
          </div>

          {/* Product Image URL Row with thumbnail preview */}
          <div className="flex flex-col sm:flex-row items-end gap-4">
            <div className="flex-1 w-full">
              <Input
                label="Lien URL de l'image du produit *"
                placeholder="https://images.unsplash.com/photo-..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                disabled={loading}
              />
            </div>
            {imageUrl && (
              <div className="h-[46px] w-[46px] rounded-xl border border-gray-100 overflow-hidden bg-slate-50 shrink-0 shadow-sm">
                <img src={imageUrl} alt="Aperçu" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
          <p className="text-[10px] text-gray-400 -mt-2">
            Entrez l'URL d'une image d'Unsplash ou de n'importe quel site d'images gratuit. Dans le Sprint 2, l'upload direct vers Firebase Storage sera actif.
          </p>

          <TextArea
            label="Description du Produit *"
            placeholder="Détaillez les caractéristiques, l'état (neuf/occase), les accessoires fournis, les garanties et délais de livraison..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-50">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => navigate("/dashboard/products")}
              disabled={loading}
              className="w-full sm:w-auto"
            >
              Annuler
            </Button>
            <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto font-bold" disabled={loading}>
              {loading ? (
                <>
                  <Icons.Loader2 className="h-4 w-4 animate-spin" />
                  <span>Ajout en cours...</span>
                </>
              ) : (
                <span>Mettre en Vente</span>
              )}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};
