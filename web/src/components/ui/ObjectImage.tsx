import Image from "next/image";
import sizes from "@/data/object-sizes.json";
import { asset } from "@/lib/asset";

export type ObjectName = keyof typeof sizes;

/** A product photo without background from public/images/products (sources and licence: tools/photos/SOURCES.md). Decorative, so it has no alt text. */
export function ObjectImage({ name, className, sizes: displaySizes = "240px", eager = false }: { name: string; className?: string; sizes?: string; eager?: boolean }) {
  const [width, height] = sizes[name as ObjectName];
  return (
    <Image
      src={asset(`/images/products/${name}.webp`)}
      alt=""
      width={width}
      height={height}
      sizes={displaySizes}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className={`h-auto w-full select-none ${className ?? ""}`}
    />
  );
}
