import type { ImageMetadata } from 'astro';

/**
 * The catalogues shown on the site, in display order (first = featured in the hero).
 * To add a catalogue: put its cover in src/assets/covers/, upload the PDF to
 * /documents/<year>/ on the server, and add an entry at the top of this list.
 */
export type Category = 'aktuelno' | 'katalozi';

export interface Catalogue {
  slug: string;
  title: string;
  /** Short line under the title. */
  tagline?: string;
  date: string; // YYYY-MM-DD
  categories: Category[];
  /** Path of the PDF on the server (kept identical to the old WordPress site). */
  pdf: string;
  cover: string; // file name in src/assets/covers
  /** Old WordPress URL path, redirected to the new page. */
  legacy: string;
}

export const categoryLabels: Record<Category, string> = {
  aktuelno: 'Актуелна понуда',
  katalozi: 'Каталози',
};

export const catalogues: Catalogue[] = [
  {
    slug: 'promo-2027',
    title: 'ПРОМО Каталог 2027',
    tagline: 'Промотивни производи и корпоративни подароци',
    date: '2026-11-10',
    categories: ['aktuelno'],
    pdf: '/documents/2027/oe.mk_KATALOG_PROMO_2027.pdf',
    cover: 'promo-2027.webp',
    legacy: '/portfolio-item/promo-katalog-2027/',
  },
  {
    slug: 'mebel-2026',
    title: 'Каталог Канцелариски Мебел',
    tagline: 'Мебел за модерна канцеларија',
    date: '2026-03-25',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2026/oe.mk_KATALOG_MEBEL_2026.pdf',
    cover: 'mebel-2026.webp',
    legacy: '/portfolio-item/katalog-mebel-2026/',
  },
  {
    slug: 'bts-2026',
    title: 'Каталог BTS STREET',
    tagline: 'Назад на училиште',
    date: '2026-06-16',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2026/oe.mk_KATALOG_BTS_2026.pdf',
    cover: 'bts-2026.webp',
    legacy: '/portfolio-item/katalog-bts-2026/',
  },
  {
    slug: 'maped-2025',
    title: 'Каталог MAPED 2025',
    date: '2025-05-16',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2025/www.oe.mk_KATALOG_Maped_2025_web.pdf',
    cover: 'maped-2025.webp',
    legacy: '/portfolio-item/katalog-maped-2025/',
  },
  {
    slug: 'karbon-2025',
    title: 'Каталог KARBON 2025',
    date: '2025-05-16',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2025/www.oe.mk-Karbon_katalog_2025_web.pdf',
    cover: 'karbon-2025.webp',
    legacy: '/portfolio-item/katalog-karbon-2025/',
  },
  {
    slug: 'optima',
    title: 'Каталог OPTIMA',
    date: '2025-01-22',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2025/oe.mk_KATALOG_OPTIMA.pdf',
    cover: 'optima.webp',
    legacy: '/portfolio-item/katalog-optima/',
  },
  {
    slug: 'maped-2024',
    title: 'Каталог MAPED 2024',
    date: '2024-05-23',
    categories: ['aktuelno'],
    pdf: '/documents/2024/KATALOG_MAPED_2024---www.oe.mk---.pdf',
    cover: 'maped-2024.webp',
    legacy: '/portfolio-item/katalog-maped-2024/',
  },
  {
    slug: 'school-collection-2025',
    title: 'Каталог SCHOOL COLLECTION 2025',
    tagline: 'Училишен прибор',
    date: '2025-05-14',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2025/www.oe.mk_Каталог_школско_2025.pdf',
    cover: 'school-2025.webp',
    legacy: '/portfolio-item/katalog-school-collection-2025/',
  },
  {
    slug: 'gift-2024',
    title: 'Каталог GIFT PROGRAM 2024',
    tagline: 'Подарете со стил',
    date: '2024-06-08',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/2024/KATALOG_GIFT_PROGRAM_2024--www.oe.mk---.pdf',
    cover: 'gift-2024.webp',
    legacy: '/portfolio-item/katalog-gift-2024/',
  },
  {
    slug: 'christmas-2024',
    title: 'Каталог CHRISTMAS 2024',
    tagline: 'Празнична декорација и подароци',
    date: '2023-11-23',
    categories: ['aktuelno'],
    pdf: '/documents/2024/CHRISTMAS_katalog_2024_WEB.pdf',
    cover: 'christmas-2024.webp',
    legacy: '/portfolio-item/katalog-christmas-2024/',
  },
  {
    slug: 'promo-2024',
    title: 'Каталог ПРОМО 2024',
    date: '2023-11-23',
    categories: ['aktuelno'],
    pdf: '/documents/2024/Katalog_Promo_2024_WEB.pdf',
    cover: 'promo-2024.webp',
    legacy: '/portfolio-item/каталог-промо-2024/',
  },
  {
    slug: 'office-express',
    title: 'Каталог ОФИС ЕКСПРЕС',
    tagline: 'Генерален каталог',
    date: '2022-08-15',
    categories: ['aktuelno', 'katalozi'],
    pdf: '/documents/oe.mk_Katalog_Ofis_Express_WEB.pdf',
    cover: 'office-express.webp',
    legacy: '/portfolio-item/katalog-oe/',
  },
  {
    slug: 'parker',
    title: 'Каталог PARKER',
    tagline: 'Пенкала за посебни прилики',
    date: '2022-02-14',
    categories: ['aktuelno'],
    pdf: '/documents/2022/WWW.OE.MK_PARKER_Katalog.pdf',
    cover: 'parker.webp',
    legacy: '/portfolio-item/каталог-rotring/',
  },
];

const coverFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/covers/*.webp', { eager: true });

export function coverOf(c: Catalogue): ImageMetadata {
  const mod = coverFiles[`../assets/covers/${c.cover}`];
  if (!mod) throw new Error(`Missing cover image: ${c.cover}`);
  return mod.default;
}

const monthNames = ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември'];

export function formatDate(iso: string): string {
  const [y, m] = iso.split('-').map(Number);
  return `${monthNames[m - 1]} ${y}`;
}

export const contact = {
  phone: '033 277 778',
  phoneHref: 'tel:+38933277778',
  email: 'info@officeexpress.com.mk',
  street: 'ул. Тодосие Паунов бр. 36',
  city: '2300 Кочани',
  country: 'Македонија',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Тодосие Паунов 36, Кочани'),
  facebook: 'https://www.facebook.com/OfficeExpress.com.mk',
};
