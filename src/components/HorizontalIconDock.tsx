import { useState, type ReactNode } from "react";

export interface DockIconItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

interface HorizontalIconDockProps {
  items: DockIconItem[];
  direction?: "left" | "right";
  className?: string;
}

export function HorizontalIconDock({
  items,
  direction = "left",
  className = "",
}: HorizontalIconDockProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const step = 52; // horizontal spacing in px between circular buttons
  const sign = direction === "left" ? -1 : 1;

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      {/* Trigger Icon (replaces the 3x3 square spread with a horizontal rail) */}
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Collapse quick navigation" : "Expand quick navigation"}
        onClick={() => setOpen((prev) => !prev)}
        className="relative z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#261447] bg-[#170C2E]/90 text-[#C6F639] backdrop-blur-md transition-transform duration-300 hover:border-[#7C3AED] active:scale-95"
      >
        <span
          className={`grid grid-cols-3 gap-0.5 transition-transform duration-300 ${
            open ? "rotate-45 scale-90" : ""
          }`}
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="h-1 w-1 rounded-full bg-current"
            />
          ))}
        </span>
      </button>

      {/* Horizontally Spreading Circular Icons */}
      <div className="pointer-events-none relative flex items-center">
        {items.map((item, index) => {
          const offset = sign * (index + 1) * step;
          const isActive = activeId === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              onClick={() => {
                setActiveId(item.id);
                setOpen(false);
              }}
              style={{
                transform: open
                  ? `translateX(${offset}px) scale(1)`
                  : "translateX(0px) scale(0.4)",
                transitionDelay: open ? `${index * 45}ms` : `${(items.length - index) * 25}ms`,
              }}
              className={`absolute left-0 z-10 flex h-11 w-11 -translate-y-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none ${
                open ? "pointer-events-auto opacity-100" : "opacity-0"
              } ${
                isActive
                  ? "border-[#C6F639] bg-[#7C3AED] text-[#0D061A]"
                  : "border-[#261447] bg-[#170C2E]/90 text-slate-100 hover:border-[#C6F639]/70 hover:text-[#C6F639]"
              }`}
            >
              {item.icon}
            </a>
          );
        })}
      </div>
    </div>
  );
}
