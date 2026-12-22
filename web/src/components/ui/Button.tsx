import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";

const styles = {
  primary: "bg-brand-strong text-white hover:bg-ink",
  dark: "bg-ink text-white hover:bg-brand-strong",
  outline: "bg-transparent text-ink ring-[1.5px] ring-inset ring-ink/25 hover:ring-ink hover:bg-white",
  light: "bg-white text-ink hover:bg-ink hover:text-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  icon?: "arrow" | "download";
  className?: string;
};

/** Links to a page, or opens a file / mail / phone address when `href` is external. */
export function Button({ href, children, variant = "primary", icon = "arrow", className = "" }: Props) {
  const cls = `group/btn inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-[0.95rem] font-semibold leading-tight transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.97] ${styles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {icon === "download" ? (
        <ArrowDown aria-hidden className="size-4.5 shrink-0 transition-transform duration-300 group-hover/btn:translate-y-1" />
      ) : (
        <ArrowRight aria-hidden className="size-4.5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={cls}>{content}</Link>;
  const web = href.startsWith("http");
  return (
    <a href={href} className={cls} target={web ? "_blank" : undefined} rel={web ? "noopener" : undefined}>
      {content}
    </a>
  );
}
