import React, { useEffect, useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input, TextArea } from "../components/ui/input";
import * as Icons from "lucide-react";

export const DashboardSettings: React.FC = () => {
  const { navigate } = useNavigation();
  const [fullname, setFullname] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopSlug, setShopSlug] = useState("");
  const [description, setDescription] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("+237");
  const [logoUrl, setLogoUrl] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load current values or set defaults
    setFullname(localStorage.getItem("mervason_user_fullname") || "Nkenfack Lando Loïc");
    setShopName(localStorage.getItem("mervason_shop_name") || "ElectroTech Cameroun");
    setShopSlug(localStorage.getItem("mervason_shop_slug") || "electrotech");
    setDescription(
      localStorage.getItem("mervason_shop_desc") ||
        "Le leader de l'électronique de qualité importé au Cameroun. Téléphones, TV, accessoires de grandes marques."
    );
    setWhatsappNumber(localStorage.getItem("mervason_shop_whatsapp") || "+237699887766");
    setLogoUrl(
      localStorage.getItem("mervason_shop_logo") ||
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&auto=format&fit=crop&q=60"
    );
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setError("");

    if (!shopName.trim() || !shopSlug.trim() || !whatsappNumber.trim()) {
      setError("Les champs Nom, Slug et WhatsApp sont obligatoires.");
      return;
    }

    // Validate WhatsApp format
    const cleanWa = whatsappNumber.replace(/\s+/g, "");
    if (!/^\+237[0-9]{9}$/.test(cleanWa)) {
      setError("Le numéro WhatsApp doit être au format Cameroun (+237 suivi de 9 chiffres).");
      return;
    }

    // Validate slug
    if (!/^[a-z0-9-]+$/.test(shopSlug.trim().toLowerCase())) {
      setError("Le slug d'URL ne peut contenir que des lettres minuscules, chiffres et tirets.");
      return;
    }

    setLoading(true);

    // Simulated Save
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("mervason_shop_name", shopName);
      localStorage.setItem("mervason_shop_slug", shopSlug.toLowerCase().trim());
      localStorage.setItem("mervason_shop_desc", description);
      localStorage.setItem("mervason_shop_whatsapp", cleanWa);
      localStorage.setItem("mervason_shop_logo", logoUrl);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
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
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-slate-50 hover:text-gray-950 cursor-pointer text-left w-full transition-all"
          >
            <Icons.ShoppingBag className="h-4 w-4" />
            <span>Mes Produits</span>
          </button>

          <button
            onClick={() => navigate("/dashboard/settings")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-600 cursor-pointer text-left w-full transition-all"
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

      {/* Settings Form main area */}
      <main className="flex-1 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Configuration de la boutique</h1>
          <p className="text-xs text-gray-500">Configurez votre profil de vente et vos coordonnées de livraison</p>
        </div>

        {success && (
          <div className="flex items-center gap-2 text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
            <Icons.CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Boutique mise à jour avec succès ! Vos modifications sont en ligne.</span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 text-xs text-red-500 font-bold bg-red-50 border border-red-100 p-3 rounded-xl">
            <Icons.AlertTriangle className="h-4 w-4 text-red-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col gap-6 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
          {/* Logo Section Row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pb-6 border-b border-gray-50">
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-slate-50 border border-gray-200 overflow-hidden shrink-0 shadow-inner flex items-center justify-center">
              {logoUrl ? (
                <img src={logoUrl} alt="Shop Logo" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              ) : (
                <Icons.Store className="h-8 w-8 text-gray-300" />
              )}
            </div>
            <div className="flex-1 w-full">
              <Input
                label="Lien URL de l'image du Logo"
                placeholder="https://images.unsplash.com/photo-..."
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                disabled={loading}
              />
              <p className="text-[10px] text-gray-400 mt-1">
                Collez un lien d'image direct. Dans le Sprint 2, vous pourrez uploader directement depuis votre appareil.
              </p>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nom de la Boutique"
              placeholder="Ex: ElectroTech Cameroun"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              disabled={loading}
            />

            <div className="w-full flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-800">Slug d'URL personnalisé (unique)</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-gray-400 font-semibold select-none pointer-events-none">
                  mervason.com/shop/
                </span>
                <input
                  type="text"
                  placeholder="nom-boutique"
                  value={shopSlug}
                  onChange={(e) => setShopSlug(e.target.value)}
                  disabled={loading}
                  className="w-full bg-white border border-gray-200 focus:border-orange-500 focus:ring-orange-500/20 text-sm text-gray-900 rounded-xl pl-[124px] pr-4 py-2.5 transition-all outline-none focus:ring-4 font-semibold"
                />
              </div>
              <p className="text-[10px] text-gray-400">
                Lettres minuscules, chiffres et tirets uniquement. Utilisé pour le lien de votre vitrine.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Numéro WhatsApp Cameroun (CTA Direct)"
              placeholder="+237XXXXXXXXX"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              disabled={loading}
            />

            <Input
              label="Nom du Responsable"
              placeholder="Ex: Nkenfack Lando Loïc"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              disabled={loading}
            />
          </div>

          <TextArea
            label="Description de la Boutique (Activité, Marque, Secteur...)"
            placeholder="Dites-en plus à vos futurs acheteurs sur ce que vous proposez..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />

          <div className="flex justify-end pt-4 border-t border-gray-50">
            <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto font-bold" disabled={loading}>
              {loading ? (
                <>
                  <Icons.Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sauvegarde...</span>
                </>
              ) : (
                <span>Sauvegarder les modifications</span>
              )}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};
