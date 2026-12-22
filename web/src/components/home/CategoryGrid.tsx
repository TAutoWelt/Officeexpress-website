import { Reveal } from "@/components/animations/Reveal";
import { getCategories } from "@/lib/content";
import { CategoryCard } from "./CategoryCard";

export function CategoryGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className={`container-page ${heading ? "pb-[clamp(72px,9.5vw,136px)]" : "py-12 lg:py-16"}`}>
      {heading && (
        <Reveal className="mb-10 max-w-3xl lg:mb-14">
          <h2 className="text-title">За секоја потреба, вистински избор.</h2>
        </Reveal>
      )}
      <Reveal stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {getCategories().map((c, i) => {
          // Wide and narrow cards swap sides on every row: 7/5, 5/7, 7/5.
          const wide = [0, 3, 4].includes(i);
          return (
            <div key={c.id} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
              <CategoryCard category={c} wide={wide} />
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
