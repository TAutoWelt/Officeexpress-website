// The only place pages read content from. In Phase C these functions can query the CMS instead.
import { brands } from "@/data/brands";
import { catalogs } from "@/data/catalogs";
import { categories } from "@/data/categories";
import { news } from "@/data/news";
import type { Catalog } from "@/types/content";

const byDate = (a: Catalog, b: Catalog) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");

export const getCatalogs = () => [...catalogs].sort(byDate);
export const getCurrentCatalogs = () => getCatalogs().filter((c) => c.status === "current");
export const getFeaturedCatalogs = () => getCurrentCatalogs().filter((c) => c.featured);
export const getCatalog = (slug: string) => catalogs.find((c) => c.slug === slug);
export const getCategories = () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getBrands = () => brands;
export const getNews = () => news;

export const getCatalogsByCategory = (slug: string) => getCatalogs().filter((c) => c.categorySlugs.includes(slug));
export const getCatalogsByBrand = (slug: string) => getCatalogs().filter((c) => c.brandSlug === slug);
export const getRelatedCatalogs = (catalog: Catalog, count = 4) => {
  const shared = (c: Catalog) => c.categorySlugs.filter((s) => catalog.categorySlugs.includes(s)).length;
  return getCurrentCatalogs()
    .filter((c) => c.id !== catalog.id)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, count);
};
