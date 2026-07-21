import { Category, Shop, Product } from "../types";

export const mockCategories: Category[] = [
  { id: "electronique", name: "Électronique & Téléphones", slug: "electronique", iconName: "Smartphone" },
  { id: "electromenager", name: "Électroménager", slug: "electromenager", iconName: "Tv" },
  { id: "mode", name: "Mode & Vêtements", slug: "mode", iconName: "Shirt" },
  { id: "maison", name: "Maison & Déco", slug: "maison", iconName: "Home" },
  { id: "beaute", name: "Beauté & Cosmétiques", slug: "beaute", iconName: "Sparkles" },
  { id: "alimentation", name: "Alimentation", slug: "alimentation", iconName: "Utensils" },
];

export const mockShops: Shop[] = [
  {
    id: "shop-electrotech",
    ownerId: "user-1",
    name: "ElectroTech Cameroun",
    slug: "electrotech",
    description: "Le leader de l'électronique de qualité importé au Cameroun. Téléphones, TV, accessoires de grandes marques.",
    whatsappNumber: "+237699887766",
    logoUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&auto=format&fit=crop&q=60",
    isActive: true,
    createdAt: "2026-01-10T12:00:00Z",
  },
  {
    id: "shop-mervasonfashion",
    ownerId: "user-2",
    name: "Mervason Chic Fashion",
    slug: "mervason-fashion",
    description: "Vêtements, chaussures et accessoires tendance pour hommes et femmes au meilleur rapport qualité-prix à Douala.",
    whatsappNumber: "+237677554433",
    logoUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150&auto=format&fit=crop&q=60",
    isActive: true,
    createdAt: "2026-02-15T14:30:00Z",
  },
  {
    id: "shop-naturebeauty",
    ownerId: "user-3",
    name: "Bio & Nature Cosmetics",
    slug: "bio-cosmetics",
    description: "Produits de beauté et soins corporels 100% naturels faits à base d'ingrédients locaux de qualité supérieure.",
    whatsappNumber: "+237655332211",
    logoUrl: "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=150&auto=format&fit=crop&q=60",
    isActive: true,
    createdAt: "2026-03-01T09:15:00Z",
  }
];

const defaultProducts: Product[] = [
  {
    id: "prod-iphone-13",
    shopId: "shop-electrotech",
    name: "iPhone 13 Pro Max 256Go",
    slug: "iphone-13-pro-max-256go",
    description: "Apple iPhone 13 Pro Max en excellent état de marche, batterie d'origine à 88%. Importé d'Europe. Vendu avec chargeur d'origine et garantie de 6 mois. Livraison ultra-rapide à Douala et Yaoundé.",
    price: 495000,
    categoryId: "electronique",
    imageUrls: [
      "https://images.unsplash.com/photo-1632649638562-6584989a6590?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "success",
    isFeatured: true,
    createdAt: "2026-07-15T10:00:00Z",
  },
  {
    id: "prod-tv-lg",
    shopId: "shop-electrotech",
    name: "Smart TV LG 43\" Ultra HD 4K",
    slug: "smart-tv-lg-43-uhd",
    description: "Téléviseur intelligent LG 43 pouces avec écran Ultra HD 4K. Système webOS ultra-fluide pré-installé avec Netflix, YouTube et Prime Video. Son Dolby Audio exceptionnel. Livré scellé dans son carton d'origine.",
    price: 220000,
    categoryId: "electromenager",
    imageUrls: [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1552975084-6e027cd345c2?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "success",
    isFeatured: true,
    createdAt: "2026-07-16T11:30:00Z",
  },
  {
    id: "prod-robe",
    shopId: "shop-mervasonfashion",
    name: "Robe de Soirée Étoilée Premium",
    slug: "robe-de-soiree-etoilee",
    description: "Sublime robe de soirée ornée de paillettes discrètes, idéale pour vos mariages, soirées et cérémonies de prestige. Matière soyeuse, extensible et très agréable à porter. Disponible en tailles S, M, L et XL.",
    price: 35000,
    categoryId: "mode",
    imageUrls: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "success",
    isFeatured: true,
    createdAt: "2026-07-17T14:00:00Z",
  },
  {
    id: "prod-karite",
    shopId: "shop-naturebeauty",
    name: "Beurre de Karité Pur 100% Bio",
    slug: "beurre-de-karite-pur-bio",
    description: "Beurre de karité authentique extrait à froid dans le septentrion du Cameroun. Sans additifs chimiques. Nourrit intensément la peau et répare en profondeur les cheveux secs et cassants. Pot de 500g.",
    price: 4500,
    categoryId: "beaute",
    imageUrls: [
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "success",
    isFeatured: true,
    createdAt: "2026-07-18T08:45:00Z",
  },
  {
    id: "prod-mixeur",
    shopId: "shop-electrotech",
    name: "Mixeur Plongeant Moulinex 1000W",
    slug: "mixeur-plongeant-moulinex-1000w",
    description: "Mixeur batteur plongeant de marque Moulinex de forte puissance (1000W). Idéal pour préparer vos soupes de légumes, sauces et purées locales en un rien de temps. Fourni avec un hachoir de 500ml et un fouet inox.",
    price: 28000,
    categoryId: "electromenager",
    imageUrls: [
      "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "warning",
    isFeatured: false,
    createdAt: "2026-07-19T09:15:00Z",
  },
  {
    id: "prod-sneakers",
    shopId: "shop-mervasonfashion",
    name: "Sneakers Street-Urban Noir & Blanc",
    slug: "sneakers-street-urban",
    description: "Paire de baskets de style streetwear urbain. Semelle épaisse et confortable absorbant les chocs. Matériaux de qualité respirants. Idéal pour un look moderne au quotidien. Tailles disponibles du 40 au 45.",
    price: 25000,
    categoryId: "mode",
    imageUrls: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "neutral",
    isFeatured: false,
    createdAt: "2026-07-20T16:20:00Z",
  },
  {
    id: "prod-huile-coco",
    shopId: "shop-naturebeauty",
    name: "Huile de Coco Vierge Pressée à Froid",
    slug: "huile-de-coco-vierge-froid",
    description: "Huile de coco vierge de première pression à froid, idéale pour l'hydratation quotidienne de la peau et des cheveux. Parfum naturel délicat sans parfums synthétiques ajoutés. Bouteille de 250ml.",
    price: 3500,
    categoryId: "beaute",
    imageUrls: [
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&auto=format&fit=crop&q=80"
    ],
    stockStatus: "success",
    isFeatured: false,
    createdAt: "2026-07-21T07:10:00Z",
  }
];

// Helper to get products from local storage if available, to provide high-fidelity edit capabilities
export function getStoredProducts(): Product[] {
  const stored = localStorage.getItem("mervason_products");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      // JSON syntax error fallback
    }
  }
  localStorage.setItem("mervason_products", JSON.stringify(defaultProducts));
  return defaultProducts;
}

export function saveProducts(products: Product[]) {
  localStorage.setItem("mervason_products", JSON.stringify(products));
}

export function addProduct(product: Product) {
  const current = getStoredProducts();
  current.push(product);
  saveProducts(current);
}

export function deleteProduct(id: string) {
  const current = getStoredProducts();
  const filtered = current.filter((p) => p.id !== id);
  saveProducts(filtered);
}

export function getProductWithShop(product: Product) {
  const shop = mockShops.find((s) => s.id === product.shopId);
  return {
    ...product,
    shopName: shop ? shop.name : "Vendeur Mervason",
    whatsappNumber: shop ? shop.whatsappNumber : "+237699000000",
    shopSlug: shop ? shop.slug : ""
  };
}

export function getAllProductsWithShop() {
  return getStoredProducts().map(getProductWithShop);
}

export function getProductBySlug(slug: string) {
  const products = getStoredProducts();
  const product = products.find((p) => p.slug === slug);
  return product ? getProductWithShop(product) : null;
}

export function getShopBySlug(slug: string) {
  return mockShops.find((s) => s.slug === slug) || null;
}

export function getProductsByShopId(shopId: string) {
  const products = getStoredProducts();
  return products.filter((p) => p.shopId === shopId).map(getProductWithShop);
}
