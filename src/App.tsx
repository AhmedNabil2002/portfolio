import { useState, useEffect, useRef, createContext, useContext, type ReactNode, type CSSProperties } from "react";

// ══════════════════════════════════════════════════════
// Types
// ══════════════════════════════════════════════════════
interface ThemeContextType {
  theme: string;
  toggle: () => void;
}

interface LangContextType {
  lang: "en" | "ar";
  toggle: () => void;
}

interface ExpItem {
  year: string;
  role: string;
  company: string;
}

interface ProjectItem {
  title: string;
  desc: string;
  tags: string[];
  link: string;
}

interface SkillCategory {
  name: string;
  items: string[];
}

interface TranslationSet {
  nav: Record<string, string>;
  hero: {
    greet: string; hi: string; name: string; full: string;
    tagline: string; work: string; touch: string; scroll: string;
    roles: string[];
  };
  about: {
    label: string; title: string; bio: string; resume: string;
    exp: ExpItem[];
  };
  skills: {
    label: string; title: string;
    cats: SkillCategory[];
  };
  projects: {
    label: string; title: string;
    items: ProjectItem[];
    visit: string;
  };
  contact: {
    label: string; title: string; sub: string;
    wa: string; emailMe: string; call: string; or: string;
    name: string; namePh: string; email: string; emailPh: string;
    msg: string; msgPh: string; send: string; sent: string; sentSub: string;
  };
  footer: { credit: string };
}

// ══════════════════════════════════════════════════════
// i18n
// ══════════════════════════════════════════════════════
const t: Record<"en" | "ar", TranslationSet> = {
  en: {
    nav: { home: "Home", about: "About", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: {
      greet: "Welcome to my portfolio",
      hi: "Hi, I'm",
      name: "Ahmed Nabil",
      full: "Elghobashy",
      tagline: "I build modern web & mobile experiences with clean code and pixel-perfect design.",
      work: "View My Work",
      touch: "Get In Touch",
      scroll: "Scroll",
      roles: ["Frontend Developer", "Mobile Developer", "React Native Expert", "Next.js Specialist"],
    },
    about: {
      label: "About Me", title: "A bit about who I am",
      bio: "I'm a passionate Frontend & Mobile Developer from Damietta, Egypt. I graduated from Damietta University in 2024 with a degree in Computer Science. Currently, I work at SeraGit where I build production-grade web applications using Next.js, TypeScript, and Tailwind CSS. I specialize in creating responsive, accessible, and visually stunning digital products. My experience includes building shipping platforms, appointment systems, and enterprise-level applications.",
      resume: "Download Resume",
      exp: [
        { year: "2025 – Present", role: "Frontend Developer", company: "SeraGit" },
        { year: "2024", role: "Freelance Frontend Developer", company: "Fleet Gate Express" },
        { year: "2020 – 2024", role: "B.Sc. Computer Science", company: "Damietta University" },
      ],
    },
    skills: {
      label: "Skills", title: "Technologies I work with",
      cats: [
        { name: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Framer Motion", "HTML5", "CSS3"] },
        { name: "Mobile", items: ["React Native", "Flutter", "Dart", "Expo", "iOS", "Android"] },
        { name: "State & APIs", items: ["Redux", "Zustand", "React Query", "REST APIs", "GraphQL", "Firebase", "Supabase"] },
        { name: "Tools & DevOps", items: ["Git", "GitHub", "Docker", "Vercel", "Figma", "VS Code", "CI/CD"] },
      ],
    },
    projects: {
      label: "Projects", title: "Featured work",
      items: [
        { title: "Fleet Gate Express", desc: "A full shipping management platform with real-time shipment tracking, Arabic RTL support, integrated logistics solutions, and responsive design across all devices.", tags: ["Next.js", "Tailwind", "TypeScript", "RTL"], link: "https://fleet-next-six.vercel.app/" },
        { title: "Fleet Appointment System", desc: "An appointment booking system for logistics operations with scheduling, management features, and a clean modern interface.", tags: ["Next.js", "React", "Tailwind", "Vercel"], link: "https://fleet-anxv.vercel.app/" },
        { title: "SeraGit Platform", desc: "Company's main production web platform built with modern technologies. A comprehensive solution featuring responsive design and enterprise-level architecture.", tags: ["Next.js", "TypeScript", "Tailwind", "Shadcn/ui"], link: "https://www.seragit.com/" },
      ],
      visit: "Visit Site",
    },
    contact: {
      label: "Contact", title: "Let's work together",
      sub: "Have a project in mind? Reach out through any channel below and I'll get back to you as soon as possible.",
      wa: "Chat on WhatsApp", emailMe: "Send Email", call: "Call Me",
      or: "Or send a message",
      name: "Name", namePh: "Your name", email: "Email", emailPh: "your@email.com",
      msg: "Message", msgPh: "Tell me about your project...",
      send: "Send Message", sent: "Message sent!", sentSub: "I'll get back to you soon.",
    },
    footer: { credit: "Designed & built by" },
  },
  ar: {
    nav: { home: "الرئيسية", about: "عنّي", skills: "المهارات", projects: "المشاريع", contact: "تواصل" },
    hero: {
      greet: "مرحباً بك في معرض أعمالي",
      hi: "أهلاً، أنا",
      name: "أحمد نبيل",
      full: "الغباشي",
      tagline: "أبني تجارب ويب وموبايل حديثة بكود نظيف وتصميم متقن.",
      work: "شاهد أعمالي",
      touch: "تواصل معي",
      scroll: "مرر للأسفل",
      roles: ["مطور واجهات أمامية", "مطور تطبيقات موبايل", "خبير React Native", "متخصص Next.js"],
    },
    about: {
      label: "عنّي", title: "نبذة عنّي",
      bio: "أنا مطور واجهات أمامية وتطبيقات موبايل شغوف من دمياط، مصر. تخرجت من جامعة دمياط عام ٢٠٢٤ بدرجة البكالوريوس في علوم الحاسب. حالياً أعمل في شركة SeraGit حيث أبني تطبيقات ويب إنتاجية باستخدام Next.js و TypeScript و Tailwind CSS. أتخصص في إنشاء منتجات رقمية متجاوبة وسهلة الوصول وجذابة بصرياً.",
      resume: "تحميل السيرة الذاتية",
      exp: [
        { year: "٢٠٢٥ – الحالي", role: "مطور واجهات أمامية", company: "SeraGit" },
        { year: "٢٠٢٤", role: "مطور واجهات أمامية مستقل", company: "Fleet Gate Express" },
        { year: "٢٠٢٠ – ٢٠٢٤", role: "بكالوريوس علوم حاسب", company: "جامعة دمياط" },
      ],
    },
    skills: {
      label: "المهارات", title: "التقنيات التي أعمل بها",
      cats: [
        { name: "الواجهات الأمامية", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Framer Motion", "HTML5", "CSS3"] },
        { name: "تطبيقات الموبايل", items: ["React Native", "Flutter", "Dart", "Expo", "iOS", "Android"] },
        { name: "إدارة الحالة و APIs", items: ["Redux", "Zustand", "React Query", "REST APIs", "GraphQL", "Firebase", "Supabase"] },
        { name: "الأدوات و DevOps", items: ["Git", "GitHub", "Docker", "Vercel", "Figma", "VS Code", "CI/CD"] },
      ],
    },
    projects: {
      label: "المشاريع", title: "أعمال مميزة",
      items: [
        { title: "Fleet Gate Express", desc: "منصة شحن متكاملة مع تتبع الشحنات في الوقت الحقيقي ودعم العربية RTL وحلول لوجستية متكاملة وتصميم متجاوب.", tags: ["Next.js", "Tailwind", "TypeScript", "RTL"], link: "https://fleet-next-six.vercel.app/" },
        { title: "نظام حجز المواعيد", desc: "نظام حجز مواعيد لعمليات الشحن اللوجستية مع ميزات الجدولة والإدارة وواجهة حديثة.", tags: ["Next.js", "React", "Tailwind", "Vercel"], link: "https://fleet-anxv.vercel.app/" },
        { title: "منصة SeraGit", desc: "المنصة الإنتاجية الرئيسية للشركة مبنية بأحدث التقنيات مع تصميم متجاوب وبنية معمارية متقدمة.", tags: ["Next.js", "TypeScript", "Tailwind", "Shadcn/ui"], link: "https://www.seragit.com/" },
      ],
      visit: "زيارة الموقع",
    },
    contact: {
      label: "تواصل", title: "لنعمل معاً",
      sub: "لديك مشروع في ذهنك؟ تواصل معي عبر أي قناة من القنوات أدناه وسأرد عليك في أقرب وقت.",
      wa: "محادثة واتساب", emailMe: "إرسال بريد", call: "اتصل بي",
      or: "أو أرسل رسالة",
      name: "الاسم", namePh: "اسمك", email: "البريد الإلكتروني", emailPh: "بريدك@email.com",
      msg: "الرسالة", msgPh: "أخبرني عن مشروعك...",
      send: "إرسال الرسالة", sent: "تم إرسال الرسالة!", sentSub: "سأرد عليك قريباً.",
    },
    footer: { credit: "تصميم وبناء" },
  },
};

const PROFILE = {
  email: "ahmedghobashcs@gmail.com",
  phone: "+201019612489",
  whatsapp: "201019612489",
  github: "https://github.com/AhmedNabil2002",
  linkedin: "https://www.linkedin.com/feed",
  cvUrl: "ahmed_nabil_cv.pdf",
};

const P_COLORS = ["#a78bfa", "#60a5fa", "#34d399"];
const P_ICONS = [
  "M13 10V3L4 14h7v7l9-11h-7z",
  "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
];
const SECS = ["home", "about", "skills", "projects", "contact"] as const;

// ══════════════════════════════════════════════════════
// Contexts
// ══════════════════════════════════════════════════════
const ThemeCtx = createContext<ThemeContextType>({ theme: "dark", toggle: () => {} });
const LangCtx = createContext<LangContextType>({ lang: "en", toggle: () => {} });
const useTheme = () => useContext(ThemeCtx);
const useLang = () => useContext(LangCtx);
const useT = (): TranslationSet => { const { lang } = useLang(); return t[lang]; };

// ══════════════════════════════════════════════════════
// Hooks & Components
// ══════════════════════════════════════════════════════
function useInView(th = 0.1): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: th });
    o.observe(el);
    return () => o.disconnect();
  }, [th]);
  return [ref, v];
}

function Anim({ children, className = "", delay = 0, style = {} }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  const [ref, v] = useInView();
  return (
    <div ref={ref} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(32px)", transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

function TypeWriter({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[idx];
    const sp = del ? 30 : 65;
    if (!del && txt === w) { const tm = setTimeout(() => setDel(true), 2200); return () => clearTimeout(tm); }
    if (del && txt === "") { setDel(false); setIdx((i) => (i + 1) % words.length); return; }
    const timer = setTimeout(() => setTxt(del ? w.substring(0, txt.length - 1) : w.substring(0, txt.length + 1)), sp);
    return () => clearTimeout(timer);
  }, [txt, del, idx, words]);
  return <span>{txt}<span style={{ color: "var(--accent)", animation: "blink 1s step-end infinite" }}>|</span></span>;
}

function Icon({ d, size = 20, sw = 2 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

// ══════════════════════════════════════════════════════
// Navbar
// ══════════════════════════════════════════════════════
function Navbar({ active }: { active: string }) {
  const tr = useT();
  const { theme, toggle: tTh } = useTheme();
  const { lang, toggle: tLn } = useLang();
  const [sc, setSc] = useState(false);
  const [op, setOp] = useState(false);

  useEffect(() => {
    const h = () => setSc(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navStyle: CSSProperties = {
    position: "fixed" as const, top: 0, left: 0, right: 0, zIndex: 50, transition: "all 0.5s",
    ...(sc ? { background: "var(--nav-bg)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid var(--sep)" } : {}),
  };

  const sunD = "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z";
  const moonD = "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z";

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#home" style={{ fontSize: 18, fontWeight: 700, textDecoration: "none", color: "var(--fg)", letterSpacing: -0.5 }}>
          <span style={{ color: "var(--accent)" }}>&lt;</span>AN<span style={{ color: "var(--accent)" }}>/&gt;</span>
        </a>
        <div className="desk-nav">
          {SECS.map((s) => (
            <a key={s} href={`#${s}`} style={{ padding: "8px 16px", borderRadius: 8, fontSize: 14, textDecoration: "none", transition: "all 0.3s", color: active === s ? "var(--accent)" : "var(--muted)", background: active === s ? "rgba(167,139,250,0.1)" : "transparent" }}>{tr.nav[s]}</a>
          ))}
          <div style={{ display: "flex", gap: 4, marginInlineStart: 12, paddingInlineStart: 12, borderInlineStart: "1px solid var(--sep)" }}>
            <button onClick={tTh} className="icon-btn" title="Theme"><Icon d={theme === "dark" ? sunD : moonD} size={18} /></button>
            <button onClick={tLn} className="icon-btn" style={{ fontSize: 13, fontWeight: 700, fontFamily: lang === "en" ? "'Noto Kufi Arabic', sans-serif" : "'Outfit', sans-serif" }}>{lang === "en" ? "ع" : "EN"}</button>
          </div>
        </div>
        <div className="mob-nav">
          <button onClick={tTh} className="icon-btn"><Icon d={theme === "dark" ? sunD : moonD} size={18} /></button>
          <button onClick={tLn} className="icon-btn" style={{ fontSize: 12, fontWeight: 700 }}>{lang === "en" ? "ع" : "EN"}</button>
          <button onClick={() => setOp(!op)} className="icon-btn"><Icon d={op ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} size={22} /></button>
        </div>
      </div>
      {op && (
        <div style={{ background: "var(--nav-bg)", backdropFilter: "blur(20px)", padding: "0 24px 16px", borderBottom: "1px solid var(--sep)" }}>
          {SECS.map((s) => <a key={s} href={`#${s}`} onClick={() => setOp(false)} style={{ display: "block", padding: "14px 0", fontSize: 15, color: "var(--muted)", textDecoration: "none", borderBottom: "1px solid var(--sep)" }}>{tr.nav[s]}</a>)}
        </div>
      )}
    </nav>
  );
}

// ══════════════════════════════════════════════════════
// Hero
// ══════════════════════════════════════════════════════
const WA_D = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z";

function Hero() {
  const tr = useT();
  const { lang } = useLang();
  const rtl = lang === "ar";
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "0 24px", overflow: "hidden" }}>
      <div className="orb orb-1" /><div className="orb orb-2" />
      <div style={{ maxWidth: 750, textAlign: "center", position: "relative", zIndex: 10 }}>
        <Anim><p className="accent-text label-text">{tr.hero.greet}</p></Anim>
        <Anim delay={0.1}>
          <h1 style={{ fontSize: "clamp(36px, 7vw, 68px)", fontWeight: 700, color: "var(--fg)", marginBottom: 8, lineHeight: 1.1 }}>
            {tr.hero.hi} <span className="gradient-text">{tr.hero.name}</span>
            <br /><span className="gradient-text">{tr.hero.full}</span>
          </h1>
        </Anim>
        <Anim delay={0.2}><div style={{ fontSize: "clamp(16px, 2.5vw, 22px)", color: "var(--muted)", marginBottom: 20, minHeight: 32 }}><TypeWriter words={tr.hero.roles} /></div></Anim>
        <Anim delay={0.3}><p style={{ color: "var(--dim)", fontSize: 17, maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 }}>{tr.hero.tagline}</p></Anim>
        <Anim delay={0.4}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary" style={{ padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 500, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>{tr.hero.work} <Icon d={rtl ? "M19 12H5M12 5l-7 7 7 7" : "M5 12h14M12 5l7 7-7 7"} size={16} /></a>
            <a href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 500, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}><Icon d={WA_D} size={18} />{tr.hero.touch}</a>
          </div>
        </Anim>
        <Anim delay={0.5}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 40 }}>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="social-link"><Icon d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="social-link"><Icon d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" /></a>
            <a href={`mailto:${PROFILE.email}`} className="social-link"><Icon d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></a>
            <a href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="social-link"><Icon d={WA_D} /></a>
          </div>
        </Anim>
      </div>
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "var(--dim)" }}>
        <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" }}>{tr.hero.scroll}</span>
        <div style={{ width: 1, height: 28, background: "linear-gradient(var(--dim), transparent)", animation: "bounce 2s infinite" }} />
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════
// About
// ══════════════════════════════════════════════════════
function About() {
  const tr = useT();
  return (
    <section id="about" style={{ padding: "120px 24px" }}>
      <div className="container">
        <Anim><p className="accent-text label-text">{tr.about.label}</p><h2 className="section-title">{tr.about.title}</h2></Anim>
        <div className="about-grid">
          <Anim delay={0.1} className="about-bio">
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>{tr.about.bio}</p>
            <a href={PROFILE.cvUrl} download className="resume-link"><Icon d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" size={18} />{tr.about.resume}</a>
          </Anim>
          <Anim delay={0.2} className="about-timeline">
            <div className="timeline">
              {tr.about.exp.map((e: ExpItem, i: number) => (
                <div key={i} className="tl-item">
                  <div className="tl-dot" />
                  <p style={{ fontSize: 12, color: "var(--accent)", marginBottom: 4, fontWeight: 500 }}>{e.year}</p>
                  <p style={{ color: "var(--fg)", fontWeight: 500, fontSize: 14 }}>{e.role}</p>
                  <p style={{ color: "var(--dim)", fontSize: 13 }}>{e.company}</p>
                </div>
              ))}
            </div>
          </Anim>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════
// Skills
// ══════════════════════════════════════════════════════
function Skills() {
  const tr = useT();
  return (
    <section id="skills" style={{ padding: "120px 24px", position: "relative" }}>
      <div className="bg-grad" />
      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <Anim><p className="accent-text label-text">{tr.skills.label}</p><h2 className="section-title">{tr.skills.title}</h2></Anim>
        <div className="skills-grid">
          {tr.skills.cats.map((g: SkillCategory, i: number) => (
            <Anim key={i} delay={i * 0.08}>
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ color: "var(--fg)", fontWeight: 600, fontSize: 14, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />{g.name}
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {g.items.map((s: string) => <span key={s} className="pill">{s}</span>)}
                </div>
              </div>
            </Anim>
          ))}
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════
// Projects
// ══════════════════════════════════════════════════════
function Projects() {
  const tr = useT();
  return (
    <section id="projects" style={{ padding: "120px 24px" }}>
      <div className="container">
        <Anim><p className="accent-text label-text">{tr.projects.label}</p><h2 className="section-title">{tr.projects.title}</h2></Anim>
        <div className="projects-grid">
          {tr.projects.items.map((p: ProjectItem, i: number) => (
            <Anim key={i} delay={i * 0.1}>
              <div className="card project-card" style={{ overflow: "hidden" }}>
                <div className="project-img" style={{ background: `linear-gradient(135deg, ${P_COLORS[i]}22, ${P_COLORS[i]}08)`, borderBottom: "1px solid var(--sep)", padding: "32px 24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 16, background: `${P_COLORS[i]}18`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${P_COLORS[i]}30` }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={P_COLORS[i]} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={P_ICONS[i]} /></svg>
                  </div>
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ color: "var(--fg)", fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ color: "var(--dim)", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                    {p.tags.map((tag: string) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-visit">{tr.projects.visit} <Icon d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" size={14} /></a>
                </div>
              </div>
            </Anim>
          ))}
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════
// Contact
// ══════════════════════════════════════════════════════
function Contact() {
  const tr = useT();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" style={{ padding: "120px 24px", position: "relative" }}>
      <div className="bg-grad-up" />
      <div className="container" style={{ maxWidth: 700, position: "relative", zIndex: 10 }}>
        <Anim style={{ textAlign: "center" }}>
          <p className="accent-text label-text">{tr.contact.label}</p>
          <h2 className="section-title" style={{ marginBottom: 8 }}>{tr.contact.title}</h2>
          <p style={{ color: "var(--dim)", maxWidth: 480, margin: "0 auto 32px" }}>{tr.contact.sub}</p>
        </Anim>
        <Anim delay={0.1}>
          <div className="contact-cards">
            <a href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="contact-card cc-wa"><Icon d={WA_D} size={22} /><span>{tr.contact.wa}</span></a>
            <a href={`mailto:${PROFILE.email}`} className="contact-card cc-email"><Icon d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" size={22} /><span>{tr.contact.emailMe}</span></a>
            <a href={`tel:${PROFILE.phone}`} className="contact-card cc-call"><Icon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" size={22} /><span>{tr.contact.call}</span></a>
          </div>
        </Anim>
        <Anim delay={0.2}>
          <p style={{ color: "var(--dim)", fontSize: 13, textAlign: "center", margin: "32px 0 20px" }}>{tr.contact.or}</p>
          {!sent ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="form-row">
                <div style={{ flex: 1 }}><label className="form-label">{tr.contact.name}</label><input type="text" placeholder={tr.contact.namePh} className="input" /></div>
                <div style={{ flex: 1 }}><label className="form-label">{tr.contact.email}</label><input type="email" placeholder={tr.contact.emailPh} className="input" /></div>
              </div>
              <div><label className="form-label">{tr.contact.msg}</label><textarea rows={4} placeholder={tr.contact.msgPh} className="input" style={{ resize: "none" }} /></div>
              <button onClick={() => setSent(true)} className="btn-primary" style={{ width: "100%", padding: "14px 0", borderRadius: 12, fontSize: 14, fontWeight: 500, border: "none", cursor: "pointer" }}>{tr.contact.send}</button>
            </div>
          ) : (
            <div style={{ padding: 48, textAlign: "center" }}>
              <div style={{ width: 48, height: 48, margin: "0 auto 14px", borderRadius: "50%", background: "rgba(52,211,153,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <p style={{ color: "var(--fg)", fontWeight: 500 }}>{tr.contact.sent}</p>
              <p style={{ color: "var(--dim)", fontSize: 14, marginTop: 4 }}>{tr.contact.sentSub}</p>
            </div>
          )}
        </Anim>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════
// Footer
// ══════════════════════════════════════════════════════
function Footer() {
  const tr = useT();
  return (
    <footer style={{ padding: "28px 24px", borderTop: "1px solid var(--sep)" }}>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
        <p style={{ color: "var(--dim)", fontSize: 13 }}>{tr.footer.credit} <span style={{ color: "var(--fg)" }}>Ahmed Nabil Elghobashy</span></p>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {[{ d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22", h: PROFILE.github }, { d: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z", h: PROFILE.linkedin }, { d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", h: `mailto:${PROFILE.email}` }].map((l, i) => (
            <a key={i} href={l.h} target="_blank" rel="noopener noreferrer" className="social-link" style={{ color: "var(--dim)" }}><Icon d={l.d} size={18} /></a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ══════════════════════════════════════════════════════
// Root
// ══════════════════════════════════════════════════════
export default function App() {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [active, setActive] = useState("home");

  useEffect(() => {
    const h = () => {
      const sp = window.scrollY + 200;
      for (const s of [...SECS].reverse()) {
        const el = document.getElementById(s);
        if (el && el.offsetTop <= sp) { setActive(s); break; }
      }
    };
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <ThemeCtx.Provider value={{ theme, toggle: () => setTheme((prev) => prev === "dark" ? "light" : "dark") }}>
      <LangCtx.Provider value={{ lang, toggle: () => setLang((prev) => prev === "en" ? "ar" : "en") }}>
        <div className={`root ${theme}`} dir={lang === "ar" ? "rtl" : "ltr"} style={{ fontFamily: lang === "ar" ? "'Noto Kufi Arabic','Outfit',sans-serif" : "'Outfit',sans-serif" }}>
          <style>{`
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Noto+Kufi+Arabic:wght@300;400;500;600;700&display=swap');
html{scroll-behavior:smooth}*{box-sizing:border-box;margin:0;padding:0}body{margin:0}
@keyframes blink{50%{opacity:0}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(8px)}}
@keyframes float{0%,100%{transform:translate(0,0)}50%{transform:translate(10px,-10px)}}
.root{min-height:100vh;transition:background 0.4s,color 0.4s}
.root.dark{--bg:#0a0a0f;--bg2:rgba(255,255,255,0.02);--fg:#fff;--muted:#a1a1aa;--dim:#71717a;--accent:#a78bfa;--sep:rgba(255,255,255,0.06);--card-bd:rgba(255,255,255,0.06);--card-hv:rgba(255,255,255,0.12);--pill-bg:rgba(255,255,255,0.04);--pill-bd:rgba(255,255,255,0.06);--input-bg:rgba(255,255,255,0.03);--input-bd:rgba(255,255,255,0.10);--nav-bg:rgba(10,10,15,0.82);--orb1:rgba(120,80,200,0.10);--orb2:rgba(60,100,200,0.07);background:var(--bg);color:var(--fg)}
.root.light{--bg:#fafaf9;--bg2:rgba(0,0,0,0.02);--fg:#1c1917;--muted:#57534e;--dim:#a8a29e;--accent:#7c3aed;--sep:rgba(0,0,0,0.08);--card-bd:rgba(0,0,0,0.08);--card-hv:rgba(0,0,0,0.15);--pill-bg:rgba(0,0,0,0.04);--pill-bd:rgba(0,0,0,0.08);--input-bg:rgba(0,0,0,0.03);--input-bd:rgba(0,0,0,0.12);--nav-bg:rgba(250,250,249,0.88);--orb1:rgba(120,80,200,0.06);--orb2:rgba(60,100,200,0.04);background:var(--bg);color:var(--fg)}
.root::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 80% 60% at 50% -20%,var(--orb1),transparent)}
.container{max-width:1080px;margin:0 auto}
.gradient-text{background:linear-gradient(135deg,var(--accent),#818cf8,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.accent-text{color:var(--accent)}.label-text{font-size:13px;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:12px;font-weight:500}
.section-title{font-size:clamp(26px,4vw,38px);font-weight:700;color:var(--fg);margin-bottom:40px}
.orb{position:absolute;border-radius:50%;filter:blur(48px);pointer-events:none}
.orb-1{top:20%;left:15%;width:280px;height:280px;background:var(--orb1);animation:float 6s ease-in-out infinite}
.orb-2{bottom:25%;right:15%;width:240px;height:240px;background:var(--orb2);animation:float 6s ease-in-out infinite 2s}
.btn-primary{background:var(--accent);color:#fff!important;transition:all 0.3s;border:none;cursor:pointer}
.btn-primary:hover{filter:brightness(1.12);box-shadow:0 8px 24px rgba(167,139,250,0.25)}
.btn-wa{background:#25D366;color:#fff!important;transition:all 0.3s}
.btn-wa:hover{background:#1ebe5a;box-shadow:0 8px 24px rgba(37,211,102,0.25)}
.icon-btn{padding:8px;border-radius:8px;background:none;border:none;color:var(--muted);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:color 0.3s}
.icon-btn:hover{color:var(--fg)}
.social-link{color:var(--dim);text-decoration:none;transition:all 0.3s;display:inline-flex}
.social-link:hover{color:var(--accent);transform:translateY(-2px)}
.card{background:var(--bg2);border:1px solid var(--card-bd);border-radius:16px;transition:all 0.4s}
.card:hover{border-color:var(--card-hv)}
.pill{padding:6px 12px;font-size:12px;border-radius:8px;background:var(--pill-bg);color:var(--muted);border:1px solid var(--pill-bd);transition:all 0.3s;cursor:default}
.pill:hover{border-color:rgba(167,139,250,0.3);color:var(--accent);background:rgba(167,139,250,0.05)}
.tag{font-size:11px;color:var(--dim);background:var(--pill-bg);padding:4px 10px;border-radius:6px}
.input{width:100%;padding:12px 16px;border-radius:12px;font-size:14px;background:var(--input-bg);border:1px solid var(--input-bd);color:var(--fg);outline:none;transition:border-color 0.3s;font-family:inherit;box-sizing:border-box}
.input::placeholder{color:var(--dim);opacity:0.5}
.input:focus{border-color:rgba(167,139,250,0.5)}
.form-label{font-size:12px;color:var(--dim);margin-bottom:6px;display:block}
.form-row{display:flex;gap:14px}
.resume-link{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--accent);text-decoration:none;font-weight:500;transition:opacity 0.3s;padding:10px 20px;border-radius:10px;background:rgba(167,139,250,0.08);border:1px solid rgba(167,139,250,0.15)}
.resume-link:hover{opacity:0.8}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.timeline{border-inline-start:1px solid var(--sep);padding-inline-start:24px}
.tl-item{position:relative;padding-bottom:28px}.tl-item:last-child{padding-bottom:0}
.tl-dot{position:absolute;top:6px;width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px var(--bg);inset-inline-start:-29px}
.skills-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}
.project-card:hover{transform:translateY(-4px);box-shadow:0 20px 40px rgba(0,0,0,0.1)}
.project-visit{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--accent);text-decoration:none;font-weight:500;transition:opacity 0.3s}
.project-visit:hover{opacity:0.7}
.contact-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.contact-card{display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px 16px;border-radius:14px;text-decoration:none;font-size:13px;font-weight:500;transition:all 0.3s;border:1px solid var(--card-bd)}
.contact-card:hover{transform:translateY(-2px)}
.cc-wa{color:#25D366;background:rgba(37,211,102,0.06)}.cc-wa:hover{background:rgba(37,211,102,0.12)}
.cc-email{color:var(--accent);background:rgba(167,139,250,0.06)}.cc-email:hover{background:rgba(167,139,250,0.12)}
.cc-call{color:#60a5fa;background:rgba(96,165,250,0.06)}.cc-call:hover{background:rgba(96,165,250,0.12)}
.bg-grad{position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(167,139,250,0.03),transparent);pointer-events:none}
.bg-grad-up{position:absolute;inset:0;background:linear-gradient(0deg,rgba(167,139,250,0.03),transparent);pointer-events:none}
.desk-nav{display:flex;align-items:center;gap:4px}
.mob-nav{display:none;align-items:center;gap:4px}
::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--sep);border-radius:3px}
::selection{background:rgba(167,139,250,0.3);color:var(--fg)}
@media(max-width:768px){.desk-nav{display:none!important}.mob-nav{display:flex!important}.about-grid{grid-template-columns:1fr!important}.skills-grid{grid-template-columns:1fr!important}.projects-grid{grid-template-columns:1fr!important}.contact-cards{grid-template-columns:1fr!important}.form-row{flex-direction:column!important}.project-img{padding:24px 16px!important}}
          `}</style>
          <Navbar active={active} />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </LangCtx.Provider>
    </ThemeCtx.Provider>
  );
}