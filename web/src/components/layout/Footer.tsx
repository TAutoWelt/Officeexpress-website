import Image from "next/image";
import Link from "next/link";
import { company, navigation } from "@/data/company";
import { asset } from "@/lib/asset";
import { getCategories } from "@/lib/content";

const link = "inline-block py-1.5 text-white/75 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page pt-16 pb-8 sm:pt-20">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.3fr]">
          <div>
            <Image src={asset("/brand/office-express-light.png")} alt="Office Express" width={1000} height={153} sizes="260px" className="h-auto w-[240px]" />
            <p className="mt-6 max-w-[17rem] text-white/75">Професионално снабдување. Повеќе можности. Подобра организација.</p>
          </div>
          <nav aria-label="Навигација во подножје">
            <h2 className="mb-3 text-lg">Страници</h2>
            <ul>
              {[...navigation, { label: "Контакт", href: "/kontakt" }].map((n) => (
                <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Категории">
            <h2 className="mb-3 text-lg">Производи</h2>
            <ul>
              {getCategories().map((c) => (
                <li key={c.id}><Link className={link} href={`/proizvodi/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 text-lg">Контакт</h2>
            <ul>
              <li><a className={link} href={company.phoneHref}>{company.phone}</a></li>
              <li><a className={link} href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><a className={link} href={company.mapsUrl} target="_blank" rel="noopener">{company.street}<br />{company.city}</a></li>
              <li><a className={link} href={company.facebook} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-14 border-t border-white/15 pt-6 text-sm text-white/65">© 2026 Office Express. Член на EUROCOM групацијата.</p>
      </div>
    </footer>
  );
}
