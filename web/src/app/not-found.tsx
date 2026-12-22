import { Button } from "@/components/ui/Button";
import { ObjectImage } from "@/components/ui/ObjectImage";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[70vh] items-center gap-8 py-16 md:grid-cols-2">
      <div>
        <h1 className="text-page">Страницата не е пронајдена.</h1>
        <p className="mt-5 text-lg text-muted">Можеби е преместена. Каталозите се тука.</p>
        <div className="mt-8"><Button href="/katalozi">Кон каталозите</Button></div>
      </div>
      <div className="mx-auto w-[min(70%,360px)]"><ObjectImage name="plane" /></div>
    </section>
  );
}
