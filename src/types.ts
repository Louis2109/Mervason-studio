export interface UserProfile {
  uid: string;
  email: string;
  fullName: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface Shop {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description: string;
  whatsappNumber: string; // Format: +237XXXXXXXXX
  logoUrl: string;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string; // lucide icon name
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  categoryId: string;
  imageUrls: string[];
  stockStatus: "success" | "warning" | "neutral";
  isFeatured: boolean;
  createdAt: string;
}
