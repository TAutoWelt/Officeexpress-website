import type { NewsItem } from "@/types/content";

// Sample news built from real catalogue publication dates. Real articles arrive with the CMS.
export const news: NewsItem[] = [
  { id: "n1", title: "Објавен е ПРОМО Каталог 2027", excerpt: "Новиот каталог со промотивни производи и корпоративни подароци е достапен за преземање.", category: "Нови каталози", publishedAt: "2026-11-10", catalogSlug: "promo-2027" },
  { id: "n2", title: "BTS STREET 2026: каталог за новата учебна година", excerpt: "Ранци и училишен прибор, собрани во еден каталог.", category: "Нови каталози", publishedAt: "2026-06-16", catalogSlug: "bts-2026" },
  { id: "n3", title: "Канцелариски мебел 2026", excerpt: "Новиот каталог со мебел за модерна канцеларија е достапен во PDF.", category: "Решенија за работни простори", publishedAt: "2026-03-25", catalogSlug: "mebel-2026" },
  { id: "n4", title: "Каталог MAPED 2025", excerpt: "Училишен и креативен прибор од Maped.", category: "Претставување брендови", publishedAt: "2025-05-16", catalogSlug: "maped-2025" },
  { id: "n5", title: "Каталог KARBON 2025", excerpt: "Боици, фломастери и прибор за цртање од Karbon.", category: "Претставување брендови", publishedAt: "2025-05-16", catalogSlug: "karbon-2025" },
];
