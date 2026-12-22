import Image from "next/image";
import { asset } from "@/lib/asset";

/** A catalogue as a physical 3D booklet built from its real cover. Sized by its container. */
export function Book({ cover, title, sizes = "(min-width: 1024px) 260px, 45vw", eager = false }: { cover: string; title: string; sizes?: string; eager?: boolean }) {
  return (
    <div className="book">
      <div className="book-back" />
      <div className="book-edge" />
      <div className="book-foot" />
      <div className="book-page" />
      <div className="book-cover">
        <div className="book-inside" />
        <Image src={asset(cover)} alt={`Насловна страница: ${title}`} width={600} height={848} sizes={sizes} quality={88} loading={eager ? "eager" : "lazy"} draggable={false} />
      </div>
    </div>
  );
}
