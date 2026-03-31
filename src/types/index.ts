export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface Drug {
  id: number;
  name: string;
  categoryId: number;
  categoryName?: string;
  description?: string;
  images: ImageInfo[];
  unit: string;
  price: number;
  requiresPrescription: boolean;
  availability: 'Available' | 'OutOfStock' | 'Discontinued';
  createdAt: string;
  updatedAt: string;
}

export interface LabTest {
  id: number;
  categoryId: number;
  categoryName?: string;
  name: string;
  description?: string;
  preparation?: string;
  sampleType: string;
  turnaroundTime: string;
  price: number;
  createdAt: string;
  updatedAt: string;
}

export interface SupermarketProduct {
  id: number;
  categoryId: number;
  categoryName?: string;
  name: string;
  brand?: string;
  images: ImageInfo[];
  description?: string;
  unit: string;
  price: number;
  availability: 'Available' | 'OutOfStock' | 'Discontinued';
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  id: number;
  authorId: number;
  authorName?: string;
  title: string;
  summary?: string;
  content: string;
  images: ImageInfo[];
  status: 'Draft' | 'Published' | 'Archived';
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogSummary {
  id: number;
  title: string;
  summary?: string;
  coverImageUrl?: string;
  status: string;
  publishedAt?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  type: 'Drug' | 'Lab' | 'Supermarket';
  typeLabel: string;
}

export interface StoreInfo {
  id: number;
  name: string;
  tagline?: string;
  address?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  openingHours?: string;
  googleMapsUrl?: string;
  googleMapsEmbed?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  about?: string;
  updatedAt: string;
}

export interface ImageInfo {
  url: string;
  publicId: string;
}

export interface Admin {
  id: number;
  name: string;
  email: string;
  profileImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiry: string;
  admin: Admin;
}
