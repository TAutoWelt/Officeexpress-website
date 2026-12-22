import Image from "next/image";
import sizes from "@/data/object-sizes.json";
import { asset } from "@/lib/asset";

export type ObjectName = keyof typeof sizes;

/** One of the rendered stationery objects from public/images/objects. Decorative, so it has no alt text. */
export function ObjectImage({ name, className, sizes: displaySizes = "240px", eager = false }: { name: string; className?: string; sizes?: string; eager?: boolean }) {
  const [width, height] = sizes[name as ObjectName];
  return (
    <Image
      src={asset(`/images/objects/${name}.webp`)}
      alt=""
      width={width}
      height={height}
      sizes={displaySizes}
      loading={eager ? "eager" : "lazy"}
      // The two ring halves must keep identical pixels, otherwise a seam shows where they meet.
      unoptimized={name.startsWith("ring-") || undefined}
      draggable={false}
      className={`h-auto w-full select-none ${className ?? ""}`}
    />
  );
}
