import React, { useState } from "react";
import { useNavigation } from "../context/NavigationContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import * as Icons from "lucide-react";

export const Login: React.FC = () => {
  const { navigate } = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);

    // Simulated login for Sprint 1
    setTimeout(() => {
      setLoading(false);
      // Mock log in successfully and redirect to dashboard
      // We will set a fake login in localStorage for development
      localStorage.setItem("mervason_logged_in", "true");
      localStorage.setItem("mervason_user_email", email);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="flex items-center justify-center py-12 md:py-16">
      <Card className="w-full max-w-md p-6 sm:p-8 rounded-3xl border-gray-100/80 shadow-md">
        <div className="flex flex-col items-center text-center gap-2 mb-6">
          <div className="h-12 w-12 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center">
            <Icons.Store className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Accès Vendeur Mervason</h1>
          <p className="text-xs text-gray-500">Connectez-vous pour gérer votre boutique et vos produits</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="email"
            label="Adresse Email"
            placeholder="votre-email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          
          <Input
            type="password"
            label="Mot de Passe"
            placeholder="••••••••"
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
                <span>Connexion...</span>
              </>
            ) : (
              <span>Se Connecter</span>
            )}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-50 text-center text-xs text-gray-500">
          <span>Vous n'avez pas encore de boutique ? </span>
          <button onClick={() => navigate("/auth/register")} className="text-orange-500 font-bold hover:underline">
            S'inscrire gratuitement
          </button>
        </div>
      </Card>
    </div>
  );
};
