import React, { useState, useEffect } from "react";
import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import { Home } from "./pages/Home";
import { ProductsCatalog } from "./pages/ProductsCatalog";
import { ProductDetail } from "./pages/ProductDetail";
import { ShopDetail } from "./pages/ShopDetail";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { DashboardSettings } from "./pages/DashboardSettings";
import { DashboardProducts } from "./pages/DashboardProducts";
import { DashboardProductsAdd } from "./pages/DashboardProductsAdd";
import * as Icons from "lucide-react";

const AppContent: React.FC = () => {
  const { currentRoute, navigate } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [shopSlug, setShopSlug] = useState("electrotech");

  // Sync Auth status with localStorage to dynamically update headers
  useEffect(() => {
    const checkAuth = () => {
      const logged = localStorage.getItem("mervason_logged_in") === "true";
      setIsLoggedIn(logged);
      if (logged) {
        const slug = localStorage.getItem("mervason_shop_slug") || "electrotech";
        setShopSlug(slug);
      }
    };

    checkAuth();
    // Periodically check or set up a small window event to react to navigation
    const interval = setInterval(checkAuth, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/");
    setMobileMenuOpen(false);
  };

  // Render correct page view according to NavigationState
  const renderPage = () => {
    switch (currentRoute) {
      case "/":
        return <Home />;
      case "/products":
        return <ProductsCatalog />;
      case "/products/:slug":
        return <ProductDetail />;
      case "/shop/:slug":
        return <ShopDetail />;
      case "/auth/login":
        return <Login />;
      case "/auth/register":
        return <Register />;
      case "/dashboard":
        return <Dashboard />;
      case "/dashboard/settings":
        return <DashboardSettings />;
      case "/dashboard/products":
        return <DashboardProducts />;
      case "/dashboard/products/add":
        return <DashboardProductsAdd />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Dynamic Dev Banner */}
      <div className="bg-orange-500 text-white text-[10px] font-bold text-center py-2 px-4 flex items-center justify-center gap-1.5 shadow-sm">
        <Icons.Sparkles className="h-3 w-3 animate-pulse shrink-0" />
        <span>Sprint 1 Terminé : UI Primitives, Router, Catalogue, Tunnel WhatsApp & Maquettes de l'Espace Vendeur</span>
      </div>

      {/* Header / Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Slogan */}
          <button onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer text-left">
            <div className="h-9 w-9 bg-orange-500 text-white rounded-xl flex items-center justify-center font-black shadow-md shadow-orange-500/20 active:scale-95 transition-transform">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-black text-base text-slate-900 tracking-tight leading-none">Mervason</span>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-orange-500 mt-0.5">Faster Delivery</span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <button
              onClick={() => navigate("/")}
              className={`hover:text-orange-500 transition-colors cursor-pointer ${
                currentRoute === "/" ? "text-orange-500" : ""
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => navigate("/products")}
              className={`hover:text-orange-500 transition-colors cursor-pointer ${
                currentRoute.startsWith("/products") ? "text-orange-500" : ""
              }`}
            >
              Catalogue Global
            </button>
            <button
              onClick={() => navigate(`/shop/${shopSlug}`)}
              className="hover:text-orange-500 transition-colors cursor-pointer"
            >
              Vendeurs Partenaires
            </button>
          </nav>

          {/* Desktop CTA / Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 hover:bg-gray-100 active:scale-95 transition-all cursor-pointer"
                >
                  <Icons.User className="h-3.5 w-3.5" />
                  <span>Mon Espace Vendeur</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Se déconnecter"
                >
                  <Icons.LogOut className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/auth/login")}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Se connecter
                </button>
                <button
                  onClick={() => navigate("/auth/register")}
                  className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold px-4 py-2.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <Icons.PlusCircle className="h-3.5 w-3.5" />
                  <span>Ouvrir une boutique</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <Icons.X className="h-5 w-5" /> : <Icons.Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100/90 py-4 px-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top duration-200">
            <button
              onClick={() => {
                navigate("/");
                setMobileMenuOpen(false);
              }}
              className="text-xs font-bold text-left py-2 border-b border-gray-50 text-slate-700 hover:text-orange-500"
            >
              Accueil
            </button>
            <button
              onClick={() => {
                navigate("/products");
                setMobileMenuOpen(false);
              }}
              className="text-xs font-bold text-left py-2 border-b border-gray-50 text-slate-700 hover:text-orange-500"
            >
              Catalogue Global
            </button>
            <button
              onClick={() => {
                navigate(`/shop/${shopSlug}`);
                setMobileMenuOpen(false);
              }}
              className="text-xs font-bold text-left py-2 border-b border-gray-50 text-slate-700 hover:text-orange-500"
            >
              Vendeurs Partenaires
            </button>

            {isLoggedIn ? (
              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => {
                    navigate("/dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 rounded-xl text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200"
                >
                  Mon Espace Vendeur
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-center py-2.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50"
                >
                  Se déconnecter
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => {
                    navigate("/auth/login");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2 text-xs font-bold text-slate-600"
                >
                  Se connecter
                </button>
                <button
                  onClick={() => {
                    navigate("/auth/register");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold"
                >
                  Ouvrir une boutique
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </div>

      {/* Footer Area */}
      <footer className="bg-slate-900 border-t border-slate-800 text-white/90 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 text-left self-start cursor-pointer">
              <div className="h-8 w-8 bg-orange-500 text-white rounded-xl flex items-center justify-center font-black">
                M
              </div>
              <span className="font-black text-lg tracking-tight">Mervason</span>
            </button>
            <p className="text-[11px] text-gray-400 leading-relaxed max-w-xs">
              La marketplace multi-vendeurs MVP à Douala, Yaoundé et partout au Cameroun. 
              Livraison directe rapide par contact WhatsApp sans intermédiaires.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-orange-500">Navigation</h4>
            <div className="flex flex-col gap-2 text-xs text-gray-300">
              <button onClick={() => navigate("/")} className="text-left hover:text-orange-400">Accueil</button>
              <button onClick={() => navigate("/products")} className="text-left hover:text-orange-400">Catalogue Global</button>
              <button onClick={() => navigate("/auth/register")} className="text-left hover:text-orange-400">Ouvrir ma boutique</button>
              <button onClick={() => navigate("/auth/login")} className="text-left hover:text-orange-400">Me connecter (Vendeur)</button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-orange-500">Contact & Support</h4>
            <div className="flex flex-col gap-2 text-xs text-gray-300">
              <p className="flex items-center gap-2">
                <Icons.Mail className="h-4 w-4 text-orange-500 shrink-0" />
                <span>support@mervason.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Icons.Phone className="h-4 w-4 text-orange-500 shrink-0" />
                <span>+237 699 00 00 00</span>
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
          <span>&copy; 2026 Mervason. Tous droits réservés.</span>
          <span>Développé de manière épurée et moderne</span>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
