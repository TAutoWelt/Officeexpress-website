export type CatalogStatus = "current" | "archived" | "upcoming";

export type Catalog = {
  id: string;
  title: string;
  slug: string;
  description?: string;
  /** Straight front cover, 600 x 848. */
  coverImage: string;
  /** Average cover colour, used for the card background. */
  tint: string;
  pdfUrl: string;
  categorySlugs: string[];
  brandSlug?: string;
  /** YYYY-MM-DD */
  publishedAt?: string;
  validFrom?: string;
  validUntil?: string;
  status: CatalogStatus;
  featured: boolean;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Decorative 3D objects from public/images/objects. */
  objects: ObjectPlacement[];
  accent: string;
  sortOrder: number;
};

export type ObjectPlacement = {
  name: string;
  /** All values are % of the scene box. */
  x: number;
  y: number;
  width: number;
  rotate?: number;
  /** Where the object drifts on hover, in px. */
  drift?: [number, number];
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  /** Official logo file. Left empty until the company supplies it. */
  logo?: string;
  description?: string;
  website?: string;
  accent: string;
  featured: boolean;
};

export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  catalogSlug: string;
};
