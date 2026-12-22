import { ObjectImage } from "./ObjectImage";

type Props = { title: string; text?: string; accent?: string; objects?: [string, string, string]; children?: React.ReactNode };

/** Heading band of the inner pages, with up to three floating objects on the right. */
export function PageIntro({ title, text, accent = "#ffe38a", objects, children }: Props) {
  const place = ["left-[2%] top-[12%] w-[31%]", "right-0 top-0 w-[29%]", "left-[38%] bottom-0 w-[29%]"];
  return (
    <section className="container-page pt-4">
      <div className="relative grid gap-6 overflow-hidden rounded-card px-6 pt-10 pb-8 sm:px-10 md:min-h-[400px] md:py-12 md:grid-cols-[1.5fr_1fr] md:items-center lg:px-16" style={{ background: accent }}>
        <div className="relative z-10">
          <h1 className="text-page animate-rise">{title}</h1>
          {text && <p className="animate-rise mt-5 max-w-[34rem] text-lg text-ink/80" style={{ "--delay": "0.1s" } as React.CSSProperties}>{text}</p>}
          {children && <div className="animate-rise mt-8" style={{ "--delay": "0.2s" } as React.CSSProperties}>{children}</div>}
        </div>
        {objects && (
          <div aria-hidden className="relative ml-auto h-[190px] w-[min(100%,300px)] md:h-full md:min-h-[310px] md:w-full">
            {objects.map((name, i) => (
              <div key={name} className={`absolute ${place[i]}`}>
                <div className="scene-in" style={{ "--from-x": "40px", "--from-y": "80px", "--delay": `${0.15 + i * 0.1}s` } as React.CSSProperties}>
                  <div className="scene-float" style={{ "--bob": "7px", "--sway": "2.5deg", "--duration": `${5 + i}s`, "--phase": `${-i * 2}s` } as React.CSSProperties}>
                    <ObjectImage name={name} eager />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
