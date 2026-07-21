import React, { useEffect, useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { getProductsByShopId, deleteProduct, mockCategories } from "../data/mockData";
import { Product } from "../types";
import * as Icons from "lucide-react";

export const DashboardProducts: React.FC = () => {
  const { navigate } = useNavigation();
  const [fullname, setFullname] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopSlug, setShopSlug] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [actionSuccess, setActionSuccess] = useState("");

  useEffect(() => {
    setFullname(localStorage.getItem("mervason_user_fullname") || "Nkenfack Lando Loïc");
    setShopName(localStorage.getItem("mervason_shop_name") || "ElectroTech Cameroun");
    setShopSlug(localStorage.getItem("mervason_shop_slug") || "electrotech");
  }, []);

  useEffect(() => {
    if (shopName) {
      const shopId = shopName === "ElectroTech Cameroun" ? "shop-electrotech" : "shop-mervasonfashion";
      const list = getProductsByShopId(shopId);
      setProducts(list);
    }
  }, [shopName, actionSuccess]);

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Voulez-vous vraiment supprimer le produit "${name}" ?`)) {
      deleteProduct(id);
      setActionSuccess(`Produit "${name}" supprimé avec succès.`);
      setTimeout(() => setActionSuccess(""), 4000);
    }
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

      {/* Products management main list */}
      <main className="flex-1 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Produits</h1>
            <p className="text-xs text-gray-500">Ajoutez, modifiez ou supprimez vos produits du catalogue de la plateforme</p>
          </div>
          <Button variant="primary" size="sm" onClick={() => navigate("/dashboard/products/add")} className="gap-1.5 self-start sm:self-center">
            <Icons.Plus className="h-4 w-4" />
            <span>Ajouter un produit</span>
          </Button>
        </div>

        {actionSuccess && (
          <div className="flex items-center gap-2 text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
            <Icons.CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}

        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
          {products.length > 0 ? (
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-100 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                    <th className="px-6 py-4">Produit</th>
                    <th className="px-6 py-4">Catégorie</th>
                    <th className="px-6 py-4">Prix</th>
                    <th className="px-6 py-4">Statut Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs">
                  {products.map((p) => {
                    const cat = mockCategories.find((c) => c.id === p.categoryId);
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                              <img src={p.imageUrls[0]} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                            </div>
                            <div className="font-bold text-slate-900 truncate max-w-[150px] sm:max-w-xs">
                              {p.name}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500 font-semibold">
                          {cat ? cat.name : p.categoryId}
                        </td>
                        <td className="px-6 py-4 font-extrabold text-slate-900">
                          {p.price.toLocaleString()} FCFA
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={p.stockStatus === "success" ? "success" : p.stockStatus === "warning" ? "warning" : "neutral"}>
                            {p.stockStatus === "success" ? "En stock" : p.stockStatus === "warning" ? "Limité" : "Épuisé"}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/products/${p.slug}`)}
                              className="p-1 h-8 w-8 text-gray-400 hover:text-orange-500"
                              title="Voir la fiche publique"
                            >
                              <Icons.Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(p.id, p.name)}
                              className="p-1 h-8 w-8 text-gray-400 hover:text-red-500"
                              title="Supprimer le produit"
                            >
                              <Icons.Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center flex flex-col items-center gap-3">
              <Icons.Inbox className="h-10 w-10 text-gray-300" />
              <div>
                <h3 className="font-bold text-gray-900">Aucun produit en ligne</h3>
                <p className="text-xs text-gray-500 mt-0.5">Vous n'avez pas encore configuré de produits à vendre.</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate("/dashboard/products/add")} className="mt-2">
                Ajouter votre premier produit
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
