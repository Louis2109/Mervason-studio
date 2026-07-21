import React, { useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { getProductBySlug } from "../data/mockData";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import * as Icons from "lucide-react";

export const ProductDetail: React.FC = () => {
  const { params, navigate } = useNavigation();
  const slug = params.slug;
  const product = getProductBySlug(slug);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) {
    return (
      <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center flex flex-col items-center gap-4 max-w-md mx-auto my-12">
        <div className="h-12 w-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
          <Icons.XCircle className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Produit introuvable</h3>
          <p className="text-xs text-gray-500 mt-1">
            Désolé, le produit demandé n'existe pas ou a été retiré de la plateforme.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => navigate("/products")}>
          Retour au Catalogue
        </Button>
      </div>
    );
  }

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!clientName.trim()) {
      setFormError("Veuillez saisir votre nom complet.");
      return;
    }
    if (!clientAddress.trim()) {
      setFormError("Veuillez préciser votre quartier/ville de livraison.");
      return;
    }

    setIsSubmitting(true);

    // Simulate express tunnel preparation
    setTimeout(() => {
      // Clean phone number (e.g. remove spaces, ensure Cameroon country code if needed)
      let phone = product.whatsappNumber;
      if (phone.startsWith("+")) {
        phone = phone.replace("+", "");
      }

      const productLink = window.location.href;

      // Construct a highly readable conversion-friendly WhatsApp text message
      const textMessage = 
        `Bonjour ${product.shopName} !\n\n` +
        `Je souhaite commander le produit suivant depuis la plateforme Mervason :\n` +
        `🛍️ *Produit :* ${product.name}\n` +
        `💵 *Prix :* ${product.price.toLocaleString()} FCFA\n\n` +
        `📍 *COORDONNÉES DE LIVRAISON :*\n` +
        `👤 *Client :* ${clientName.trim()}\n` +
        `🏠 *Lieu :* ${clientAddress.trim()}\n\n` +
        `🔗 *Lien Produit :* ${productLink}\n\n` +
        `Merci de me recontacter pour confirmer la livraison.`;

      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(textMessage)}`;
      
      // Redirect to WhatsApp
      window.open(whatsappUrl, "_blank");
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-gray-500">
        <button onClick={() => navigate("/")} className="hover:text-orange-500 cursor-pointer">
          Accueil
        </button>
        <Icons.ChevronRight className="h-3 w-3 text-gray-300" />
        <button onClick={() => navigate("/products")} className="hover:text-orange-500 cursor-pointer">
          Catalogue
        </button>
        <Icons.ChevronRight className="h-3 w-3 text-gray-300" />
        <span className="text-gray-900 truncate max-w-[150px] sm:max-w-xs">{product.name}</span>
      </nav>

      {/* Detail Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Side: Product Images */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square bg-slate-50 border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <img
              src={product.imageUrls[activeImageIdx]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-4 left-4 z-10">
              <Badge variant={product.stockStatus === "success" ? "success" : product.stockStatus === "warning" ? "warning" : "neutral"}>
                {product.stockStatus === "success" ? "Disponible" : product.stockStatus === "warning" ? "Stock Limité" : "Épuisé"}
              </Badge>
            </div>
          </div>

          {/* Thumbnail Panel */}
          {product.imageUrls.length > 1 && (
            <div className="flex gap-3">
              {product.imageUrls.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden bg-slate-50 border-2 transition-all cursor-pointer ${
                    activeImageIdx === idx ? "border-orange-500 shadow-sm" : "border-gray-100 hover:border-gray-300"
                  }`}
                >
                  <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Details & Express Tunnel Form */}
        <div className="flex flex-col gap-6">
          {/* Shop Tag & Header */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => navigate(`/shop/${product.shopSlug}`)}
              className="inline-flex items-center gap-1.5 self-start text-xs font-extrabold uppercase tracking-widest text-orange-500 hover:underline cursor-pointer"
            >
              <Icons.Store className="h-3.5 w-3.5" />
              <span>{product.shopName}</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Price Highlight */}
          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-400">Prix direct vendeur</span>
              <span className="text-2xl font-black text-slate-900">
                {product.price.toLocaleString()} FCFA
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
              <Icons.Truck className="h-3.5 w-3.5" />
              <span>Livraison Directe</span>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400">Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Tunnel d'achat Express Form */}
          <Card className="border-orange-200/60 bg-gradient-to-br from-white to-orange-50/20 p-5 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-slate-900">
              <div className="h-8 w-8 bg-orange-100 text-orange-500 rounded-lg flex items-center justify-center">
                <Icons.Zap className="h-4 w-4 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-tight text-slate-900">Achat Express WhatsApp</h3>
                <p className="text-[10px] text-gray-500">Pas de compte requis, commandez directement !</p>
              </div>
            </div>

            <form onSubmit={handleOrderSubmit} className="flex flex-col gap-3">
              <Input
                label="Votre Nom Complet"
                placeholder="Ex: Jean Dupont"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                disabled={isSubmitting}
                className="bg-white text-gray-900"
              />
              <Input
                label="Votre Quartier / Ville de livraison"
                placeholder="Ex: Akwa, Douala"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                disabled={isSubmitting}
                className="bg-white text-gray-900"
              />

              {formError && (
                <div className="flex items-center gap-1.5 text-xs text-red-500 font-bold bg-red-50 border border-red-100 p-2.5 rounded-xl">
                  <Icons.AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full font-bold mt-2 gap-2 justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Icons.Loader2 className="h-4 w-4 animate-spin" />
                    <span>Redirection en cours...</span>
                  </>
                ) : (
                  <>
                    <Icons.MessageSquareCode className="h-4 w-4 text-white" />
                    <span>Commander Direct sur WhatsApp</span>
                  </>
                )}
              </Button>
            </form>

            <div className="text-center mt-3 text-[10px] text-gray-400">
              Vous allez être redirigé vers l'application WhatsApp pour finaliser l'achat avec le vendeur.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
