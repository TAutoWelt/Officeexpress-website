const months = ["јануари", "февруари", "март", "април", "мај", "јуни", "јули", "август", "септември", "октомври", "ноември", "декември"];

/** "2026-11-10" -> "ноември 2026" */
export function formatMonth(iso: string) {
  const [year, month] = iso.split("-").map(Number);
  return `${months[month - 1]} ${year}`;
}

const latin: Record<string, string> = { а: "a", б: "b", в: "v", г: "g", д: "d", ѓ: "g", е: "e", ж: "z", з: "z", ѕ: "dz", и: "i", ј: "j", к: "k", л: "l", љ: "lj", м: "m", н: "n", њ: "nj", о: "o", п: "p", р: "r", с: "s", т: "t", ќ: "k", у: "u", ф: "f", х: "h", ц: "c", ч: "c", џ: "dz", ш: "s", ѐ: "e", ѝ: "i" };

/** Same key for both scripts, so "мапед" finds "MAPED" and "mebel" finds "мебел". */
export const searchable = (text: string) => text.toLowerCase().replace(/[а-џѐѝ]/g, (c) => latin[c] ?? c);
