import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, categoryIcons, menuItems } from "../data/menu";
import { formatNumber, formatPrice } from "../utils/format";

const ALL = categories[0];

// یکسان‌سازی متن برای جستجو: ی/ک عربی، ارقام فارسی و عربی، نیم‌فاصله، کشیده و اعراب
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[\u064A\u0649]/g, "\u06CC")
    .replace(/\u0643/g, "\u06A9")
    .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u200C\u200D\u0640\u064B-\u0652]/g, "");
}

// موبایل: کارت افقی و فشرده (عکس کنار متن) | تبلت و دسکتاپ: کارت عمودی بزرگ
function MenuCard({ item, index }) {
  const [failed, setFailed] = useState(false);
  const showImage = item.image && !failed;
  return (
    <motion.article layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: .35, delay: Math.min(index, 11) * .035 }} className="group flex overflow-hidden rounded-[18px] border border-coffee/10 bg-white/65 shadow-[0_8px_24px_rgba(59,41,34,.035)] transition duration-300 sm:block sm:rounded-[22px] sm:hover:-translate-y-1 sm:hover:shadow-soft">
      <div className="relative min-h-[120px] w-[116px] shrink-0 overflow-hidden bg-sand/30 sm:aspect-[1.42/1] sm:min-h-0 sm:w-auto">
        {showImage
          ? <img src={item.image} alt={item.name} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]" />
          : <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sand/40 to-sand/10 text-4xl sm:text-5xl" role="img" aria-label={item.name}><span className="opacity-80 transition duration-500 group-hover:scale-110">{categoryIcons[item.category]}</span></div>}
        {item.popular && <span className="absolute start-2 top-2 rounded-full bg-cream/95 px-2 py-1 text-[10px] font-bold text-coffee shadow-sm sm:start-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[11px]"><span className="sm:hidden">محبوب</span><span className="hidden sm:inline">محبوب مهمانان</span></span>}
        <span className="absolute bottom-3 end-3 hidden rounded-full bg-coffee/85 px-3 py-1.5 text-[11px] text-cream backdrop-blur sm:block">{item.category}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:block sm:p-5">
        <div className="sm:flex sm:items-start sm:justify-between sm:gap-3">
          <h3 className="font-display text-[16px] font-semibold leading-snug text-coffee sm:text-[20px]">{item.name}</h3>
          <span className="hidden shrink-0 whitespace-nowrap pt-1 text-sm font-semibold text-coffee sm:block">{formatPrice(item.price)}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.8] text-muted sm:mt-2 sm:line-clamp-none sm:max-w-[36ch] sm:text-[13px] sm:leading-[1.9]">{item.description}</p>
        <span className="mt-auto pt-2 text-[14px] font-semibold text-coffee sm:hidden">{formatPrice(item.price)}</span>
      </div>
    </motion.article>
  );
}

// برگه‌ی پایین‌آمدنی دسته‌بندی‌ها (فقط موبایل)، شبیه نمونه‌ی اپلیکیشن
function CategorySheet({ open, active, onSelect, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="sheet-backdrop" className="fixed inset-0 z-[60] bg-coffee/45 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }} onClick={onClose} aria-hidden="true" />
          <motion.div key="sheet" role="dialog" aria-modal="true" aria-label="دسته‌بندی‌ها" className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[82vh] flex-col rounded-t-[28px] bg-cream pb-[env(safe-area-inset-bottom)] shadow-2xl md:hidden" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }}>
            <div className="flex items-center justify-between px-6 pb-3 pt-5">
              <h3 className="font-display text-xl font-bold text-coffee">دسته‌بندی‌ها</h3>
              <button onClick={onClose} aria-label="بستن" className="grid h-10 w-10 place-items-center rounded-full border border-coffee/15 text-coffee"><X size={18} /></button>
            </div>
            <div className="grid grid-cols-3 gap-3 overflow-y-auto px-6 pb-6 pt-1">
              {categories.map(category => (
                <button key={category} onClick={() => onSelect(category)} aria-pressed={active === category} className={`flex min-h-[108px] flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3 text-center text-[12.5px] font-semibold leading-5 transition ${active === category ? "border-coffee bg-coffee text-cream" : "border-coffee/10 bg-white/70 text-coffee active:bg-sand/30"}`}>
                  <span className="text-3xl" aria-hidden="true">{categoryIcons[category]}</span>
                  <span>{category}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState(ALL);
  const [query, setQuery] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const chipRefs = useRef({});
  const firstRender = useRef(true);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  // چیپ فعال را در نوار اسکرول‌شونده به مرکز بیاور (به‌جز بار اول)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    chipRefs.current[active]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  const pickFromSheet = (category) => {
    setActive(category);
    setSheetOpen(false);
    setTimeout(() => document.getElementById("menu-grid")?.scrollIntoView({ behavior: "smooth", block: "start" }), 90);
  };

  const filtered = useMemo(() => menuItems.filter(item => {
    const matchesCategory = active === ALL || item.category === active;
    const q = normalize(query.trim());
    const matchesSearch = !q || normalize(`${item.name} ${item.description} ${item.category}`).includes(q);
    return matchesCategory && matchesSearch;
  }), [active, query]);

  return (
    <section id="menu" className="scroll-mt-24 bg-[#F8F5EF] py-16 md:py-32">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">با دقت و هدف ساخته شده</p>
          <h2 className="section-title mt-4">برای هر لحظه،<br/><em>چیزی کوچک و دلنشین.</em></h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-8 text-muted">با دقت انتخاب شده، با وسواس آماده شده و همیشه ارزش آهسته‌کردن دارد. مورد علاقه‌ی تازه‌ی خود را در زیر پیدا کنید.</p>
        </div>

        <label className="mx-auto mt-8 flex max-w-md min-w-0 items-center gap-3 rounded-full border border-coffee/15 bg-white/70 px-5 py-3.5 md:mt-12">
          <Search size={17} className="shrink-0 text-muted" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="جستجو در منو..." className="w-full bg-transparent text-[14px] text-coffee outline-none placeholder:text-muted/70" aria-label="جستجوی آیتم‌های منو" />
          {query && <button onClick={() => setQuery("")} aria-label="پاک کردن جستجو" className="grid h-6 w-6 shrink-0 place-items-center"><X size={15} /></button>}
        </label>

        {/* موبایل: نوار چسبان زیر هدر | دسکتاپ: چیپ‌های چندردیفه و وسط‌چین */}
        <div className="sticky top-[76px] z-30 -mx-6 mt-5 border-b border-coffee/10 bg-[#F8F5EF]/95 px-6 py-3 backdrop-blur md:static md:mx-0 md:mt-8 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
          <div className="flex items-center gap-2">
            <button onClick={() => setSheetOpen(true)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coffee text-cream active:scale-95 md:hidden" aria-label="نمایش همه‌ی دسته‌بندی‌ها" aria-haspopup="dialog"><LayoutGrid size={17} /></button>
            <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto scrollbar-none md:flex-wrap md:justify-center md:overflow-visible" role="group" aria-label="فیلتر منو بر اساس دسته‌بندی">
              {categories.map(category => (
                <button key={category} ref={el => { chipRefs.current[category] = el; }} onClick={() => setActive(category)} aria-pressed={active === category} className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-[13px] font-semibold transition md:py-3 ${active === category ? "border-coffee bg-coffee text-cream" : "border-coffee/15 bg-transparent text-muted hover:border-coffee/50 hover:text-coffee"}`}>{category}</button>
              ))}
            </div>
          </div>
        </div>

        <div id="menu-grid" className="mb-4 mt-6 scroll-mt-36 text-xs text-muted md:mt-10">
          {formatNumber(filtered.length)} انتخاب خوشمزه برای کشف
        </div>

        <motion.div layout className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => <MenuCard key={item.id} item={item} index={index} />)}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && <div className="rounded-3xl border border-dashed border-coffee/20 px-4 py-16 text-center"><p className="font-display text-2xl font-semibold text-coffee">فعلاً چیزی در حال دم‌کشیدن نیست.</p><p className="mt-2 text-[15px] text-muted">عبارت یا دسته‌بندی دیگری را امتحان کنید.</p><button className="mt-5 text-[13px] font-bold underline underline-offset-4" onClick={() => { setActive(ALL); setQuery(""); }}>پاک کردن فیلترها</button></div>}
      </div>

      <CategorySheet open={sheetOpen} active={active} onSelect={pickFromSheet} onClose={closeSheet} />
    </section>
  );
}
