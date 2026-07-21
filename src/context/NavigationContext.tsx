import React, { createContext, useContext, useState, useEffect } from "react";

export type RoutePath =
  | "/"
  | "/products"
  | "/products/:slug"
  | "/shop/:slug"
  | "/auth/login"
  | "/auth/register"
  | "/dashboard"
  | "/dashboard/settings"
  | "/dashboard/products"
  | "/dashboard/products/add";

interface NavigationContextProps {
  currentPath: string; // The raw hash or path, e.g. "/products/iphone-13"
  currentRoute: RoutePath; // The matched route pattern, e.g. "/products/:slug"
  params: Record<string, string>; // Extracted path variables
  navigate: (path: string) => void; // Function to navigate
}

const NavigationContext = createContext<NavigationContextProps | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>("/");

  // Synchronize with Hash on load and hashchange
  useEffect(() => {
    const handleHashChange = () => {
      // e.g. if location.hash is "#/products/iphone-13", path is "/products/iphone-13"
      let hash = window.location.hash;
      if (!hash) {
        hash = "#/";
      }
      const rawPath = hash.substring(1) || "/";
      setCurrentPath(rawPath);
    };

    handleHashChange(); // Initial check
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = (path: string) => {
    // Prefix with / if not present
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    window.location.hash = `#${cleanPath}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Simple pattern matching for routes
  // Matches static paths and paths with a single trailing :slug parameter
  const matchRoute = (path: string): { route: RoutePath; params: Record<string, string> } => {
    const segments = path.split("/").filter(Boolean);

    // Default Home
    if (segments.length === 0) {
      return { route: "/", params: {} };
    }

    // Auth
    if (segments[0] === "auth") {
      if (segments[1] === "login") return { route: "/auth/login", params: {} };
      if (segments[1] === "register") return { route: "/auth/register", params: {} };
    }

    // Dashboard
    if (segments[0] === "dashboard") {
      if (!segments[1]) return { route: "/dashboard", params: {} };
      if (segments[1] === "settings") return { route: "/dashboard/settings", params: {} };
      if (segments[1] === "products") {
        if (segments[2] === "add") return { route: "/dashboard/products/add", params: {} };
        return { route: "/dashboard/products", params: {} };
      }
    }

    // Products
    if (segments[0] === "products") {
      if (segments[1]) {
        return { route: "/products/:slug", params: { slug: segments[1] } };
      }
      return { route: "/products", params: {} };
    }

    // Shop
    if (segments[0] === "shop") {
      if (segments[1]) {
        return { route: "/shop/:slug", params: { slug: segments[1] } };
      }
    }

    // Fallback to Home
    return { route: "/", params: {} };
  };

  const { route: currentRoute, params } = matchRoute(currentPath);

  return (
    <NavigationContext.Provider value={{ currentPath, currentRoute, params, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};
