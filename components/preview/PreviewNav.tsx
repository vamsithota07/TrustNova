"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/constants";
import { usePathname } from "next/navigation";

/** Navbar for the preview page only: clear over the film, then a dark blurred bar so the logo never sits on top of the content. */
export default function PreviewNav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isActive = (href: string) => (href === "/" ? pathname === "/" || pathname === "/preview" : pathname.startsWith(href));

  useEffect(() => {
    setOpen(false);
    const film = document.querySelector<HTMLElement>('section[aria-label="Built from the work"]');
    const onScroll = () => {
      if (!film) return setSolid(true); // every other page: the dark bar from the start
      const end = film.offsetTop + film.offsetHeight - window.innerHeight;
      setSolid(window.scrollY > end - 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300"
      style={{
        pointerEvents: "none",
        background: solid ? "rgba(14,12,11,0.82)" : "transparent",
        backdropFilter: solid ? "blur(12px)" : "none",
        WebkitBackdropFilter: solid ? "blur(12px)" : "none",
        borderBottom: `1px solid ${solid ? "rgba(248,245,241,0.08)" : "transparent"}`,
      }}
    >
      <div className={`preview-wrap flex items-center transition-[padding] duration-300 ${solid ? "py-3" : "py-5 md:py-6"}`}>
        <Link href="/" className="pointer-events-auto inline-flex items-center opacity-95 transition-opacity hover:opacity-80">
          <Image src="/logo.png" alt="TrustNova" width={140} height={140} priority className="-my-3 h-16 w-auto md:-my-4 md:h-[88px]" />
        </Link>

        {/* the live site's menu, in the dark style */}
        <nav className="pointer-events-auto ml-auto hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                isActive(l.href) ? "bg-white/10 text-white" : l.highlight ? "text-[#E08A62] hover:text-[#F2A36B]" : "text-[#CFC4BA] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="pointer-events-auto ml-6 hidden rounded-full bg-[#F8F5F1] px-6 py-2.5 text-[13px] font-semibold text-[#171412] transition-shadow hover:shadow-[0_0_30px_rgba(208,122,90,.45)] lg:inline-flex"
        >
          Contact
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="pointer-events-auto ml-auto inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#F8F5F1] hover:bg-white/10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          className="pointer-events-auto mx-3 mb-3 flex flex-col rounded-2xl border p-2 lg:hidden"
          style={{ background: "rgba(23,20,18,.97)", borderColor: "rgba(248,245,241,.1)" }}
          aria-label="Mobile"
        >
          {[...navLinks, { label: "Contact", href: "/contact" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`flex min-h-[48px] items-center rounded-xl px-4 text-[15px] font-medium text-[#F8F5F1] hover:bg-white/5 ${isActive(l.href) ? "bg-white/10" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
