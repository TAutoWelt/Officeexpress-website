import type { Brand } from "@/types/content";

// Only brands that have their own catalogue on the current site.
// `logo` stays empty until Office Express supplies the official files; the name is set in plain type until then.
export const brands: Brand[] = [
  { id: "maped", name: "Maped", slug: "maped", description: "Училишен и креативен прибор", accent: "#93d9f2", featured: true },
  { id: "karbon", name: "Karbon", slug: "karbon", description: "Боици, фломастери и цртање", accent: "#b9cff5", featured: true },
  { id: "optima", name: "Optima", slug: "optima", description: "Пенкала и канцелариски материјали", accent: "#ffb9b0", featured: true },
  { id: "parker", name: "Parker", slug: "parker", description: "Пенкала за посебни прилики", accent: "#b4c8da", featured: true },
];
