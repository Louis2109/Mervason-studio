import React, { useEffect, useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { getProductsByShopId } from "../data/mockData";
import * as Icons from "lucide-react";

export const Dashboard: React.FC = () => {
  const { navigate } = useNavigation();
  const [fullname, setFullname] = useState("Vendeur Démo");
  const [shopName, setShopName] = useState("Ma Super Boutique");
  const [email, setEmail] = useState("demo@mervason.com");
  const [waNumber, setWaNumber] = useState("+237699887766");

  useEffect(() => {
    // Check if logged in, otherwise set demo data to make preview instant and engaging!
    const loggedIn = localStorage.getItem("mervason_logged_in");
    if (loggedIn !== "true") {
      // Auto-populate demo info so user can view the fully loaded dashboard instantly
      localStorage.setItem("mervason_logged_in", "true");
      localStorage.setItem("mervason_user_email", "electro-seller@mervason.com");
      localStorage.setItem("mervason_user_fullname", "Nkenfack Lando Loïc");
      localStorage.setItem("mervason_shop_name", "ElectroTech Cameroun");
      localStorage.setItem("mervason_shop_whatsapp", "+237699887766");
    }

    setFullname(localStorage.getItem("mervason_user_fullname") || "Nkenfack Lando Loïc");
    setShopName(localStorage.getItem("mervason_shop_name") || "ElectroTech Cameroun");
    setEmail(localStorage.getItem("mervason_user_email") || "electro-seller@mervason.com");
    setWaNumber(localStorage.getItem("mervason_shop_whatsapp") || "+237699887766");
  }, []);

  // Filter products by shop
  const shopId = shopName === "ElectroTech Cameroun" ? "shop-electrotech" : "shop-mervasonfashion";
  const myProducts = getProductsByShopId(shopId);

  const handleLogout = () => {
    localStorage.removeItem("mervason_logged_in");
    localStorage.removeItem("mervason_user_email");
    localStorage.removeItem("mervason_user_fullname");
    localStorage.removeItem("mervason_shop_name");
    localStorage.removeItem("mervason_shop_whatsapp");
    navigate("/auth/login");
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 pb-16">
      {/* Dashboard Sidebar */}
      <aside className="w-full md:w-64 shrink-0 flex flex-col gap-3">
        {/* Merchant Card */}
        <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-800 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-orange-500 rounded-xl flex items-center justify-center font-bold text-white uppercase text-sm shadow-md">
              {shopName.substring(0, 2)}
            </div>
            <div className="truncate">
              <h3 className="font-extrabold text-sm truncate leading-tight">{shopName}</h3>
              <p className="text-[10px] text-gray-400 font-semibold truncate mt-0.5">{fullname}</p>
            </div>
          </div>
          <div className="h-px bg-slate-800" />
          <div className="text-[10px] text-gray-400 flex flex-col gap-1.5 font-semibold">
            <div className="flex items-center gap-1.5 truncate">
              <Icons.Mail className="h-3 w-3 text-orange-500" />
              <span className="truncate">{email}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Icons.Phone className="h-3 w-3 text-orange-500" />
              <span>{waNumber}</span>
            </div>
          </div>
        </div>

        {/* Navigation Sidebar List */}
        <div className="bg-white border border-gray-100 rounded-3xl p-4 flex flex-col gap-1 shadow-sm">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-600 cursor-pointer text-left w-full transition-all"
          >
            <Icons.LayoutDashboard className="h-4 w-4" />
            <span>Vue d'ensemble</span>
          </button>
          
          <button
            onClick={() => navigate("/dashboard/products")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-slate-50 hover:text-gray-950 cursor-pointer text-left w-full transition-all"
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
            onClick={() => navigate(`/shop/${shopName === "ElectroTech Cameroun" ? "electrotech" : "mervason-fashion"}`)}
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

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col gap-8">
        {/* Welcome message */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Bonjour, {fullname} !</h1>
            <p className="text-xs text-gray-500">Bienvenue dans votre espace vendeur Mervason.</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate("/dashboard/products/add")}
            className="gap-1.5 self-start sm:self-center"
          >
            <Icons.Plus className="h-4 w-4" />
            <span>Ajouter un produit</span>
          </Button>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card className="flex items-center gap-4 bg-white border border-gray-100 p-5 rounded-2xl shadow-sm">
            <div className="h-12 w-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center shrink-0">
              <Icons.ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Mes Produits</span>
              <h3 className="text-xl font-black text-slate-900 mt-0.5">{myProducts.length}</h3>
            </div>
          </Card>

          <Card className="flex items-center gap-4 bg-white border border-gray-100 p-5 rounded-2xl shadow-sm">
            <div className="h-12 w-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center shrink-0">
              <Icons.Eye className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Vues Totales</span>
              <h3 className="text-xl font-black text-slate-900 mt-0.5">142</h3>
            </div>
          </Card>

          <Card className="flex items-center gap-4 bg-white border border-gray-100 p-5 rounded-2xl shadow-sm">
            <div className="h-12 w-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
              <Icons.MessageSquareCode className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Clics WhatsApp</span>
              <h3 className="text-xl font-black text-slate-900 mt-0.5">38</h3>
            </div>
          </Card>
        </div>

        {/* Content Section: Quick look list */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Vos Produits Récents</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/dashboard/products")}
              className="text-xs rounded-xl"
            >
              Gérer mes produits
            </Button>
          </div>

          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            {myProducts.length > 0 ? (
              <div className="divide-y divide-gray-50">
                {myProducts.map((p) => (
                  <div key={p.id} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50/55 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-11 w-11 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                        <img src={p.imageUrls[0]} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-gray-900 truncate">{p.name}</h4>
                        <span className="text-[10px] text-gray-400 font-semibold">{p.price.toLocaleString()} FCFA</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0">
                      <Badge variant={p.stockStatus === "success" ? "success" : p.stockStatus === "warning" ? "warning" : "neutral"}>
                        {p.stockStatus === "success" ? "En Stock" : p.stockStatus === "warning" ? "Limité" : "Épuisé"}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/products/${p.slug}`)}
                        className="p-1 h-8 w-8 text-slate-500 hover:text-orange-500"
                        title="Voir la fiche publique"
                      >
                        <Icons.Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center flex flex-col items-center gap-3">
                <Icons.Inbox className="h-8 w-8 text-gray-300" />
                <p className="text-xs text-gray-500">Aucun produit en ligne pour le moment.</p>
                <Button variant="outline" size="sm" onClick={() => navigate("/dashboard/products/add")}>
                  Ajouter votre premier produit
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
