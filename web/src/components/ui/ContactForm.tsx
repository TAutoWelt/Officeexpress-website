"use client";

import { ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { company } from "@/data/company";

const types = [
  { id: "info", label: "Општи информации" },
  { id: "sorabotka", label: "Деловна соработка" },
  { id: "ponuda", label: "Барање за понуда" },
  { id: "katalozi", label: "Производи и каталози" },
];

const field = "mt-2 w-full rounded-xl bg-paper px-4 py-3 ring-[1.5px] ring-inset ring-ink/20 user-invalid:ring-brand-strong";

/** Prototype form: there is no backend yet, so it opens a ready-made e-mail in the visitor's mail app. */
export function ContactForm() {
  const params = useSearchParams();
  const [opened, setOpened] = useState(false);
  const initial = types.some((t) => t.id === params.get("tip")) ? params.get("tip")! : "info";

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const type = types.find((t) => t.id === d.type)!.label;
    const body = [d.message, "", d.name, d.company, d.email, d.phone].filter((line, i) => i === 1 || line).join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent([type, d.subject].filter(Boolean).join(": "))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-card bg-surface p-6 ring-1 ring-line sm:grid-cols-2 sm:p-10">
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-medium">Вид на прашање</legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <label key={t.id} className="flex min-h-11 cursor-pointer items-center rounded-xl px-4 text-[0.95rem] font-medium ring-[1.5px] ring-ink/20 transition-colors ring-inset has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
              <input type="radio" name="type" value={t.id} defaultChecked={t.id === initial} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="font-medium">Име и презиме<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-medium">Компанија<input name="company" autoComplete="organization" className={field} /></label>
      <label className="font-medium">Е-пошта<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="font-medium">Телефон<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label className="font-medium sm:col-span-2">Предмет<input name="subject" className={field} /></label>
      <label className="font-medium sm:col-span-2">Порака<textarea name="message" required rows={5} className={field} /></label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button type="submit" className="group/btn inline-flex min-h-13 items-center gap-2.5 rounded-xl bg-brand-strong px-6 font-semibold text-white transition-[background-color,scale] hover:bg-ink active:scale-[0.97]">
          Подготви е-порака
          <ArrowRight aria-hidden className="size-4.5 transition-transform group-hover/btn:translate-x-1" />
        </button>
        <p role="status" className="max-w-xs text-[0.95rem] text-muted">
          {opened ? `Ако пораката не се отвори, пишете ни на ${company.email}.` : "Ќе се отвори вашата апликација за е-пошта."}
        </p>
      </div>
    </form>
  );
}
