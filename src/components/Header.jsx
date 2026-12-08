import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpLeft, Home, UtensilsCrossed, BookOpen, MapPin, Phone } from "lucide-react";

const links = [
  { label: "خانه", href: "#home", Icon: Home },
  { label: "منو", href: "#menu", Icon: UtensilsCrossed },
  { label: "داستان ما", href: "#about", Icon: BookOpen },
  { label: "ما را ببینید", href: "#contact", Icon: MapPin }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // قفل اسکرول صفحه، بستن با Escape و بستن خودکار هنگام بزرگ شدن صفحه
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-coffee/10 bg-cream/90 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <button className="grid h-11 w-11 place-items-center rounded-full bg-coffee text-cream transition active:scale-95 md:hidden" onClick={() => setOpen(true)} aria-label="باز کردن ناوبری" aria-expanded={open} aria-controls="mobile-drawer">
            <Menu size={22} />
          </button>
          <a href="#home" className="group flex items-center gap-3" aria-label="صفحه اصلی جونیپر و گرین">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-coffee text-cream font-display text-xl font-bold">ج.</span>
            <span className="leading-tight">
              <span className="block font-display text-[19px] font-bold text-coffee">جونیپر و گرین</span>
              <span className="block text-[11px] text-muted">قهوه · آشپزخانه</span>
            </span>
          </a>
          <nav className="hidden items-center gap-9 md:flex" aria-label="ناوبری اصلی">
            {links.map(({ label, href }) => <a key={href} className="nav-link" href={href}>{label}</a>)}
          </nav>
          <a href="#menu" className="hidden items-center gap-2 rounded-full bg-coffee px-5 py-3 text-[13px] font-semibold text-cream transition hover:bg-[#594035] md:inline-flex">
            مشاهده منو <ArrowUpLeft size={14} />
          </a>
        </div>
      </header>

      {/* کشوی موبایل خارج از <header> رندر می‌شود، چون backdrop-blur باعث می‌شود عناصر fixed داخل آن درست جایگذاری نشوند */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="backdrop" className="fixed inset-0 z-[60] bg-coffee/45 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }} onClick={close} aria-hidden="true" />
            <motion.aside key="drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="ناوبری" className="fixed inset-y-0 start-0 z-[70] flex w-[84%] max-w-[340px] flex-col overflow-y-auto bg-cream px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 shadow-2xl md:hidden" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .28, ease: [.22, 1, .36, 1] }}>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-coffee text-cream font-display text-xl font-bold">ج.</span>
                  <span className="font-display text-[18px] font-bold text-coffee">جونیپر و گرین</span>
                </span>
                <button onClick={close} className="grid h-11 w-11 place-items-center rounded-full border border-coffee/15 text-coffee active:scale-95" aria-label="بستن ناوبری"><X size={20} /></button>
              </div>
              <nav className="mt-8 flex flex-col gap-1" aria-label="ناوبری موبایل">
                {links.map(({ label, href, Icon }) => (
                  <a key={href} href={href} onClick={close} className="flex items-center gap-4 rounded-2xl px-2 py-3.5 text-[17px] font-semibold text-coffee transition active:bg-sand/30">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sand/35"><Icon size={18} /></span>
                    {label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto pt-8">
                <a href="#menu" onClick={close} className="flex items-center justify-center gap-3 rounded-full bg-coffee px-6 py-4 text-[14px] font-bold text-cream active:scale-[.98]">مشاهده منو <ArrowUpLeft size={15} /></a>
                <a href="tel:+15550142780" className="mt-4 flex items-center justify-center gap-2 text-[13px] text-muted"><Phone size={14} /><span dir="ltr">+۱ (۵۵۵) ۰۱۴-۲۷۸۰</span></a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
