import Header from "./components/Header";
import MenuSection from "./components/MenuSection";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpLeft, Instagram, MapPin, Clock3, Phone, Coffee, Leaf } from "lucide-react";
import { formatYear } from "./utils/format";

const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } } };

function App() {
  return (
    <div className="overflow-x-clip bg-cream text-ink">
      <Header />
      <main>
        <section id="home" className="relative min-h-[640px] scroll-mt-20 bg-[#2a1f19] pt-[76px] md:min-h-[850px]">
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=2200&q=90" alt="قهوه‌ی تازه‌دم‌شده روی پیشخوان کافه" fetchPriority="high" className="h-full w-full object-cover object-center"/>
            <div className="absolute inset-0 bg-gradient-to-l from-[#1d1713]/85 via-[#1d1713]/55 to-[#1d1713]/10"/>
            <div className="absolute inset-0 bg-[#1d1713]/40 md:hidden"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1d1713]/40 via-transparent to-[#1d1713]/15"/>
          </div>
          <div className="container-shell relative flex min-h-[564px] items-center pb-14 pt-16 md:min-h-[774px] md:pb-16 md:pt-20">
            <motion.div initial="hidden" animate="show" variants={rise} className="max-w-2xl text-cream">
              <p className="mb-7 flex items-center gap-3 text-[13px] font-semibold text-[#E4CDAE]"><span className="h-px w-9 bg-[#E4CDAE]"/> آیین قهوه در محله‌ی شما</p>
              <h1 className="font-display text-[2.6rem] sm:text-[clamp(3.2rem,7.5vw,6.4rem)] font-bold leading-[1.3]">چیزهای خوب<br/><em className="font-light">زمان می‌خواهند.</em></h1>
              <p className="mt-8 max-w-md text-[15px] leading-8 text-cream/80 md:text-[17px] md:leading-9">قهوه‌ای که ارزش ماندن دارد. غذاهایی که با دقت و علاقه آماده می‌شوند. گوشه‌ای کوچک از آرامش، در دل همین همه شلوغی.</p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a href="#menu" className="inline-flex items-center gap-4 rounded-full bg-cream px-7 py-4 text-[13px] font-bold text-coffee transition hover:bg-white">مشاهده منو <ArrowUpLeft size={15}/></a>
                <a href="#about" className="text-[13px] font-semibold text-cream/85 underline decoration-cream/40 underline-offset-8 transition hover:decoration-cream">داستان ما</a>
              </div>
            </motion.div>
          </div>
          <a href="#menu" className="absolute bottom-8 end-[max(24px,calc((100vw-1200px)/2))] hidden items-center gap-3 text-xs text-cream/80 md:flex">برای ادامه پایین بروید <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/40"><ArrowDown size={14}/></span></a>
        </section>

        <section className="border-b border-coffee/10 bg-cream py-8">
          <div className="container-shell grid gap-6 text-center sm:grid-cols-3 sm:gap-4">
            <div className="flex items-center justify-center gap-3"><Coffee size={17} className="text-coffee"/><span className="text-xs font-semibold text-muted">رست در حجم کم</span></div>
            <div className="flex items-center justify-center gap-3"><Leaf size={17} className="text-coffee"/><span className="text-xs font-semibold text-muted">مواد اولیه‌ی فصلی</span></div>
            <div className="flex items-center justify-center gap-3"><span className="font-display text-lg text-coffee">♡</span><span className="text-xs font-semibold text-muted">ساخته‌شده برای لحظه‌های خوب</span></div>
          </div>
        </section>

        <MenuSection />

        <section id="about" className="scroll-mt-24 bg-cream py-16 md:py-32">
          <div className="container-shell grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={rise} className="relative">
              <div className="overflow-hidden rounded-[180px_180px_18px_18px]">
                <img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85" alt="فضای گرم و دلنشین یک کافه‌ی تخصصی قهوه" loading="lazy" className="aspect-[4/5] w-full object-cover"/>
              </div>
              <div className="absolute -bottom-7 -end-2 max-w-[200px] rounded-2xl bg-sand p-5 shadow-soft sm:-end-8">
                <p className="font-display text-2xl font-bold text-coffee">از سال ۲۰۱۸</p>
                <p className="mt-1 text-xs leading-6 text-coffee/80">جایی در همسایگی برای مکث، ارتباط و لذت بردن از چیزهای کوچک.</p>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={rise} className="lg:py-10">
              <p className="eyebrow">زندگی روزمره، کمی آهسته‌تر</p>
              <h2 className="section-title mt-5">ریشه در قهوه‌ی خوب<br/><em>و همنشینی دلپذیر.</em></h2>
              <p className="mt-7 text-[15px] leading-9 text-muted">جونیپر و گرین از یک ایده‌ی ساده شروع شد: ساختن فضایی دلنشین که قهوه‌اش با دقت انتخاب می‌شود، غذایش صادقانه است و هیچ‌کس عجله ندارد. ما با تولیدکنندگانی دقیق و دلسوز همکاری می‌کنیم، در حجم کم می‌پزیم و به جزئیات افتخار می‌کنیم.</p>
              <p className="mt-4 text-[15px] leading-9 text-muted">برای آیین صبحگاهی‌تان، یک ناهار طولانی یا یک فنجان دیگر پیش از بازگشت به خانه سر بزنید. سر میز همیشه جا هست.</p>
              <a href="#contact" className="mt-9 inline-flex items-center gap-3 border-b border-coffee/40 pb-2 text-[13px] font-bold text-coffee transition hover:gap-5">به ما سر بزنید <ArrowUpLeft size={14}/></a>
            </motion.div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-coffee py-16 text-cream md:py-24">
          <div className="absolute -end-20 -top-32 h-96 w-96 rounded-full border border-cream/10"/>
          <div className="absolute -end-4 -top-16 h-64 w-64 rounded-full border border-cream/10"/>
          <div className="container-shell relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div><p className="eyebrow !text-sand">یک میز منتظر شماست</p><h2 className="mt-4 max-w-xl font-display text-4xl font-bold leading-[1.4] md:text-6xl md:leading-[1.35]">برای یک قهوه‌ی دیگر<br/><em className="font-light">جا باز کنید.</em></h2></div>
            <a href="#contact" className="inline-flex items-center gap-4 rounded-full border border-cream/35 px-7 py-4 text-[13px] font-semibold transition hover:bg-cream hover:text-coffee">برنامه‌ریزی برای بازدید <ArrowUpLeft size={15}/></a>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 bg-[#F8F5EF] py-16 md:py-28">
          <div className="container-shell">
            <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
              <div><p className="eyebrow">راه رسیدن به ما</p><h2 className="section-title mt-4">بفرمایید <em>داخل.</em></h2><p className="mt-6 max-w-sm text-[15px] leading-8 text-muted">چه برای اولین بار بیایید و چه برای صدمین بار، همیشه چیز خوبی برایتان دم کرده‌ایم.</p></div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="border-t border-coffee/15 pt-5"><MapPin size={19} className="text-coffee"/><h3 className="mt-5 font-display text-xl font-semibold text-coffee">نشانی ما</h3><p className="mt-2 text-[15px] leading-7 text-muted">کوچه‌ی بید، پلاک ۲۴<br/>محله‌ی قدیم، شهر شما</p></div>
                <div className="border-t border-coffee/15 pt-5"><Clock3 size={19} className="text-coffee"/><h3 className="mt-5 font-display text-xl font-semibold text-coffee">ساعات کاری</h3><p className="mt-2 text-[15px] leading-7 text-muted">دوشنبه تا جمعه · ۷:۳۰ تا ۱۷:۰۰<br/>شنبه و یکشنبه · ۸:۳۰ تا ۱۶:۰۰</p></div>
                <div className="border-t border-coffee/15 pt-5"><Phone size={19} className="text-coffee"/><h3 className="mt-5 font-display text-xl font-semibold text-coffee">تماس با ما</h3><a href="tel:+15550142780" dir="ltr" className="mt-2 inline-block text-[15px] text-muted hover:text-coffee">+۱ (۵۵۵) ۰۱۴-۲۷۸۰</a></div>
                <div className="border-t border-coffee/15 pt-5"><Instagram size={19} className="text-coffee"/><h3 className="mt-5 font-display text-xl font-semibold text-coffee">ما را دنبال کنید</h3><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-[15px] text-muted hover:text-coffee"><span dir="ltr">@juniperandgrain</span> <ArrowUpLeft size={13}/></a></div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-[#241B17] py-8 text-cream/70">
        <div className="container-shell flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-start">
          <a href="#home" className="font-display text-xl font-bold text-cream">جونیپر و گرین<span className="text-sand">.</span></a>
          <div className="flex gap-6 text-xs"><a href="#home" className="hover:text-cream">خانه</a><a href="#menu" className="hover:text-cream">منو</a><a href="#about" className="hover:text-cream">داستان ما</a><a href="#contact" className="hover:text-cream">تماس</a></div>
          <p className="text-xs">© {formatYear(new Date().getFullYear())} جونیپر و گرین. ساخته‌شده با دقت.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
