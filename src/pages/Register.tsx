import React, { useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import * as Icons from "lucide-react";

export const Register: React.FC = () => {
  const { navigate } = useNavigation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shopName, setShopName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("+237");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!fullName || !email || !password || !shopName || !whatsappNumber) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Validate WhatsApp format (should match +237...)
    const cleanWa = whatsappNumber.replace(/\s+/g, "");
    if (!/^\+237[0-9]{9}$/.test(cleanWa)) {
      setError("Le numéro WhatsApp doit être au format Cameroun (+237 suivi de 9 chiffres).");
      return;
    }

    setLoading(true);

    // Simulated registration for Sprint 1
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("mervason_logged_in", "true");
      localStorage.setItem("mervason_user_email", email);
      localStorage.setItem("mervason_user_fullname", fullName);
      localStorage.setItem("mervason_shop_name", shopName);
      localStorage.setItem("mervason_shop_whatsapp", cleanWa);
      navigate("/dashboard");
    }, 1200);
  };

  return (
    <div className="flex items-center justify-center py-12 md:py-16">
      <Card className="w-full max-w-lg p-6 sm:p-8 rounded-3xl border-gray-100/80 shadow-md">
        <div className="flex flex-col items-center text-center gap-2 mb-6">
          <div className="h-12 w-12 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center animate-pulse">
            <Icons.Rocket className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Ouvrir ma Boutique Mervason</h1>
          <p className="text-xs text-gray-500">Commencez à vendre vos produits avec livraison directe WhatsApp</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              type="text"
              label="Nom Complet"
              placeholder="Ex: Paul Biya"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={loading}
            />
            <Input
              type="email"
              label="Adresse Email"
              placeholder="paul@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              type="text"
              label="Nom de votre Boutique"
              placeholder="Ex: Douala Tech Center"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              disabled={loading}
            />
            <Input
              type="tel"
              label="Numéro WhatsApp (Format Cameroun)"
              placeholder="+237699887766"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              disabled={loading}
            />
          </div>

          <Input
            type="password"
            label="Mot de passe"
            placeholder="Min. 6 caractères"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          {error && (
            <div className="flex items-center gap-1.5 text-xs text-red-500 font-bold bg-red-50 border border-red-100 p-2.5 rounded-xl">
              <Icons.AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button type="submit" variant="primary" className="w-full mt-2 py-3 justify-center" disabled={loading}>
            {loading ? (
              <>
                <Icons.Loader2 className="h-4 w-4 animate-spin" />
                <span>Création de votre boutique...</span>
              </>
            ) : (
              <span>Créer Ma Boutique Gratuitement</span>
            )}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-50 text-center text-xs text-gray-500">
          <span>Vous avez déjà un compte ? </span>
          <button onClick={() => navigate("/auth/login")} className="text-orange-500 font-bold hover:underline">
            Se connecter
          </button>
        </div>
      </Card>
    </div>
  );
};
