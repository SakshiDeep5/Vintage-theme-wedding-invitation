import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 40"
      className={`text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      aria-hidden
    >
      <path d="M4 20 H116" className="text-gold" stroke="currentColor" strokeWidth="0.6" />
      {[18, 32, 46].map((x) => (
        <g key={x}>
          <path d={`M${x} 20 q6 -10 14 -10 q-4 8 -14 10z`} />
          <path d={`M${x} 20 q6 10 14 10 q-4 -8 -14 -10z`} />
        </g>
      ))}
      {[74, 88, 102].map((x) => (
        <g key={x}>
          <path d={`M${x} 20 q-6 -10 -14 -10 q4 8 14 10z`} />
          <path d={`M${x} 20 q-6 10 -14 10 q4 -8 14 -10z`} />
        </g>
      ))}
      <circle cx="60" cy="20" r="3.2" className="text-burgundy" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Corner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={`pointer-events-none absolute h-12 w-12 text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden
    >
      <path d="M4 56 V4 H56" className="text-gold" stroke="currentColor" />
      <path d="M4 30 q14 -4 18 -18 q-14 4 -18 18z" />
      <path d="M30 4 q-4 14 -18 18" />
      <circle cx="12" cy="12" r="2" className="text-burgundy" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="label-caps text-gold">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-light italic @md:text-5xl">{title}</h2>
      <Sprig className="mx-auto mt-5 w-36" />
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-5xl scroll-mt-16 px-5 py-20 @md:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function Modal({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);

      prev?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-noir/80 p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="relative max-h-full w-full max-w-3xl overflow-auto outline-none animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
