"use client";

import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { company, navigation } from "@/data/company";
import { asset } from "@/lib/asset";

const isActive = (href: string, path: string) => (href === "/" ? path === "/" : path.startsWith(href));

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1100px)");
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${scrolled || open ? "border-line bg-paper/95 backdrop-blur-md" : "border-transparent bg-paper"}`}>
      <div className="container-page flex h-[68px] items-center justify-between gap-6 min-[1100px]:h-[84px]">
        <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
          <Image src={asset("/brand/office-express-dark.png")} alt="Office Express, почетна" width={900} height={137} sizes="230px" loading="eager" className="h-auto w-[178px] min-[1100px]:w-[214px]" />
        </Link>

        <nav aria-label="Главна навигација" className="hidden min-[1100px]:block">
          <ul className="flex items-center gap-1">
            {navigation.map(({ href, label }) => {
              const active = isActive(href, path);
              return (
                <li key={href}>
                  <Link href={href} aria-current={active ? "page" : undefined} className={`relative block px-3.5 py-2.5 text-[0.95rem] font-medium transition-colors ${active ? "text-ink" : "text-ink/70 hover:text-ink"}`}>
                    {label}
                    {active && <motion.span layoutId="nav-active" className="absolute inset-x-3.5 bottom-1 h-[3px] rounded-full bg-brand" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden min-[1100px]:block">
          <Button href="/kontakt?tip=ponuda" className="!min-h-12 !px-5">Побарај понуда</Button>
        </div>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-12 place-items-center rounded-xl active:bg-ink/5 min-[1100px]:hidden"
        >
          <span className="sr-only">{open ? "Затвори мени" : "Отвори мени"}</span>
          {open ? <X aria-hidden className="size-7" /> : <Menu aria-hidden className="size-7" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto bg-paper min-[1100px]:hidden"
          >
            <div className="container-page flex min-h-full flex-col justify-between gap-8 pt-4 pb-8">
              <nav aria-label="Мобилна навигација">
                <ul>
                  {navigation.map(({ href, label }, i) => (
                    <motion.li key={href} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.3 }} className="border-b border-line">
                      <Link href={href} onClick={() => setOpen(false)} aria-current={isActive(href, path) ? "page" : undefined} className="block py-3.5 font-display text-[1.7rem] font-bold tracking-tight aria-[current=page]:text-brand-strong">
                        {label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="grid gap-3" onClick={() => setOpen(false)}>
                <Button href="/katalozi">ИСТРАЖИ КАТАЛОЗИ</Button>
                <Button href="/kontakt?tip=ponuda" variant="outline">ПОБАРАЈ ПОНУДА</Button>
                <a href={company.phoneHref} className="flex min-h-12 items-center justify-center gap-2.5 font-semibold">
                  <Phone aria-hidden className="size-5" /> {company.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
