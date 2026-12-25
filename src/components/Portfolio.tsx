import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Sun,
  Moon,
  ArrowUpRight,
  ArrowDown,
  ShieldCheck,
  X,
  Award,
  Cpu,
  Workflow,
  Check,
  Copy,
  Mail,
  FolderGit2,
  Terminal,
  Sparkles,
  Layers,
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook, FaTelegramPlane, FaAws } from 'react-icons/fa';
import {
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
  SiCloudflare,
} from 'react-icons/si';
import { useLanguage } from '../store/useLanguage';
import { translations, CREDENTIALS_LIST } from '../i18n/translations';
import LanguageSelector from './LanguageSelector';

const EMAIL = 'hnamhocit@gmail.com';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export default function Portfolio() {
  const { lang } = useLanguage();
  const t = translations[lang] || translations.vi;
  const credentials = CREDENTIALS_LIST[lang] || CREDENTIALS_LIST.vi;

  const [isDark, setIsDark] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);

  // Smooth GPU-driven parallax motion values for the layered portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 160, damping: 24, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Main portrait shifts slightly (max ±7px), tilt stays subtle
  const frontX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const frontY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const frontRotateY = useTransform(smoothX, [-1, 1], [-3, 3]);
  const frontRotateX = useTransform(smoothY, [-1, 1], [3, -3]);

  // Back layers move out-of-phase for crisp depth
  const layer1X = useTransform(smoothX, [-1, 1], [12, -12]);
  const layer1Y = useTransform(smoothY, [-1, 1], [10, -10]);
  const layer2X = useTransform(smoothX, [-1, 1], [-14, 14]);
  const layer2Y = useTransform(smoothY, [-1, 1], [-11, 11]);

  // Theme initialization
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Circular reveal theme toggle using View Transitions API
  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !isDark;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyTheme = () => {
      setIsDark(nextDark);
      document.documentElement.classList.toggle('dark', nextDark);
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!docWithVT.startViewTransition || prefersReduced) {
      applyTheme();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = docWithVT.startViewTransition(() => {
      applyTheme();
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCredentials(false);
      }
    };
    if (showCredentials) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showCredentials]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty('--mx', `${e.clientX}px`);
    el.style.setProperty('--my', `${e.clientY}px`);

    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedId(code);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    });
  };

  // Tech stack aligned with real projects (vntez, code-doctor, AniVFX)
  const coreSkills = [
    {
      name: 'TypeScript',
      shortName: 'TypeScript',
      icon: <SiTypescript size={15} />,
      hoverColor: 'group-hover:text-[#3178C6]',
      projects: 'vntez, code-doctor, AniVFX',
    },
    {
      name: 'Next.js',
      shortName: 'Next.js',
      icon: <SiNextdotjs size={15} />,
      hoverColor: 'group-hover:text-slate-950 dark:group-hover:text-white',
      projects: 'vntez, AniVFX',
    },
    {
      name: 'Node.js',
      shortName: 'Node.js',
      icon: <SiNodedotjs size={16} />,
      hoverColor: 'group-hover:text-[#339933]',
      projects: 'vntez, code-doctor',
    },
    {
      name: 'PostgreSQL',
      shortName: 'PostgreSQL',
      icon: <SiPostgresql size={16} />,
      hoverColor: 'group-hover:text-[#4169E1]',
      projects: 'vntez',
    },
    {
      name: 'Docker',
      shortName: 'Docker',
      icon: <SiDocker size={16} />,
      hoverColor: 'group-hover:text-[#2496ED]',
      projects: 'vntez, code-doctor',
    },
    {
      name: 'Cloudflare',
      shortName: 'Cloudflare',
      icon: <SiCloudflare size={16} />,
      hoverColor: 'group-hover:text-[#F38020]',
      projects: 'vntez, AniVFX',
    },
  ];

  const projectIcon = (id: string) => {
    if (id === 'vntez') return <Layers size={18} />;
    if (id === 'code-doctor') return <Terminal size={18} />;
    return <Sparkles size={18} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative min-h-[100dvh] w-full flex flex-col bg-[var(--bg)] transition-colors font-sans overflow-x-clip"
      >
        {/* Subtle Dot-Grid + Cursor Spotlight Overlay */}
        <div
          className="pointer-events-none fixed inset-0 spotlight-grid z-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed inset-0 spotlight-glow z-0"
          aria-hidden="true"
        />

        {/* ============================================================ */}
        {/* HEADER: Gọn gàng, bổ sung mục Dự án cạnh Chứng chỉ */}
        {/* ============================================================ */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: REVEAL_EASE }}
          className="relative z-20 w-full max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-8 pt-5 pb-3 flex items-center justify-between shrink-0"
        >
          {/* Minimalist Logo Mark */}
          <a href="/" className="flex items-center gap-2 group">
            <span className="font-mono text-xs sm:text-sm font-bold px-2 py-0.5 rounded-md bg-[#1E3A5F]/10 text-[#1E3A5F] dark:bg-sky-500/15 dark:text-sky-300 transition-colors">
              hn
            </span>
            <span className="font-mono text-sm sm:text-base tracking-tight text-slate-800 dark:text-slate-200 font-semibold">
              hnamhocit
              <span className="text-[#1E3A5F] dark:text-sky-400 font-bold">.dev</span>
            </span>
          </a>

          {/* Right Navigation & Tools */}
          <div className="flex items-center gap-0.5 sm:gap-1.5">
            {/* Projects Anchor */}
            <a
              href="#projects"
              className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
              title={t.nav.projects}
            >
              <FolderGit2 size={15} className="text-[#1E3A5F] dark:text-sky-400 shrink-0" />
              <span className="hidden sm:inline">{t.nav.projects}</span>
            </a>

            {/* Credentials Modal Trigger */}
            <button
              onClick={() => setShowCredentials(true)}
              className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
              title={t.nav.credentials}
            >
              <Award size={15} className="text-amber-500 shrink-0" />
              <span className="hidden sm:inline">{t.nav.credentials}</span>
            </button>

            {/* Language Selector */}
            <LanguageSelector />

            {/* Theme Toggle Button (Circular View Transition origin) */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg bg-transparent hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title={t.nav.themeToggle}
              aria-label={t.nav.themeToggle}
            >
              {isDark ? (
                <Sun size={17} className="text-amber-400" />
              ) : (
                <Moon size={17} className="text-slate-700 dark:text-slate-200" />
              )}
            </button>
          </div>
        </motion.header>

        {/* ============================================================ */}
        {/* CENTER HERO: Kéo gọn để mép trên Dự án nổi bật ló lên đáy màn hình */}
        {/* ============================================================ */}
        <main className="relative z-10 w-full flex-1 px-4 sm:px-8">
          <section className="w-full max-w-4xl lg:max-w-5xl mx-auto pt-8 sm:pt-12 md:pt-14 pb-10 sm:pb-12 md:min-h-[calc(100dvh-11rem)] flex items-center">
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
              {/* Left Column: Greeting, Value Prop, CTAs & Tech Row */}
              <div className="md:col-span-7 space-y-4 sm:space-y-5 text-center md:text-left">
                <div className="space-y-2.5">
                  <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: REVEAL_EASE, delay: 0.04 }}
                    className="font-display font-bold text-2xl sm:text-3xl md:text-[2.25rem] lg:text-[2.7rem] text-slate-900 dark:text-slate-100 tracking-tight leading-tight flex flex-wrap items-baseline justify-center md:justify-start gap-x-2 md:whitespace-nowrap"
                  >
                    <span className="whitespace-nowrap">{t.hero.greeting}</span>
                    <span className="text-[#1E3A5F] dark:text-sky-300 font-extrabold whitespace-nowrap">
                      {t.hero.name}
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, ease: REVEAL_EASE, delay: 0.1 }}
                    className="text-sm sm:text-base md:text-lg font-semibold text-[#1E3A5F] dark:text-sky-400 tracking-tight"
                  >
                    {t.hero.role}
                  </motion.p>

                  {/* 2-line concise value proposition + job availability */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, ease: REVEAL_EASE, delay: 0.16 }}
                    className="space-y-2 pt-0.5 max-w-xl mx-auto md:mx-0"
                  >
                    <p className="text-sm sm:text-[0.975rem] leading-relaxed text-slate-700 dark:text-slate-300">
                      {t.hero.valueProp}
                    </p>
                    <p className="inline-flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400">
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                      </span>
                      <span>{t.hero.availability}</span>
                    </p>
                  </motion.div>
                </div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, ease: REVEAL_EASE, delay: 0.22 }}
                  className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1"
                >
                  {/* Primary CTA: Xem CV ↗ (Shimmer + Arrow nudge) */}
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer group px-5 py-2.5 rounded-full bg-[#1E3A5F] hover:bg-[#152843] dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{t.hero.ctaResume}</span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  {/* Secondary CTA: Xem dự án */}
                  <a
                    href="#projects"
                    className="group px-4 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#1E3A5F]/50 dark:hover:border-sky-400/60 bg-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{t.hero.ctaProjects}</span>
                    <ArrowDown
                      size={14}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                    />
                  </a>

                  {/* Social Icons */}
                  <div className="flex items-center gap-2">
                    <a
                      href="https://github.com/hnamhocit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-transparent hover:bg-slate-100/70 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      title="GitHub"
                      aria-label="GitHub"
                    >
                      <FaGithub size={15} />
                    </a>

                    <a
                      href="https://linkedin.com/in/hnamhocit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-transparent hover:bg-slate-100/70 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      title="LinkedIn"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin size={15} />
                    </a>

                    <a
                      href="https://t.me/hnamhocit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-transparent hover:bg-slate-100/70 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      title="Telegram"
                      aria-label="Telegram"
                    >
                      <FaTelegramPlane size={15} />
                    </a>
                  </div>
                </motion.div>

                {/* Tech Stack Row: Real stack with brand color & project tooltip on hover */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, ease: REVEAL_EASE, delay: 0.28 }}
                  className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70"
                >
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 sm:gap-x-6 gap-y-2.5">
                    {coreSkills.map((s) => (
                      <div
                        key={s.name}
                        className="group relative flex items-center gap-1.5 transition-all duration-200 cursor-default py-1"
                        tabIndex={0}
                      >
                        <span
                          className={`text-slate-400 dark:text-slate-500 transition-colors duration-200 ${s.hoverColor}`}
                        >
                          {s.icon}
                        </span>
                        <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100 tracking-tight transition-colors duration-200">
                          {s.shortName}
                        </span>

                        {/* Tooltip */}
                        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-2.5 py-1 text-[11px] font-medium shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 z-30">
                          {t.projects.usedInPrefix} {s.projects}
                          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-slate-100" />
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Layered Portrait with Subtle Mouse Parallax */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.56, ease: REVEAL_EASE, delay: 0.18 }}
                className="md:col-span-5 flex justify-center py-2 sm:py-0"
                style={{ perspective: 900 }}
              >
                <div className="relative w-44 h-52 sm:w-56 sm:h-64 md:w-64 md:h-76 lg:w-68 lg:h-80 select-none group">
                  {/* Layer 1: Bottom-Left Rich Navy Card (opposing parallax) */}
                  <motion.div
                    style={{ x: layer1X, y: layer1Y }}
                    className="absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] bg-[#1c4473] dark:bg-[#143254] -translate-x-3.5 translate-y-3.5 sm:-translate-x-5 sm:translate-y-5 shadow-md will-change-transform"
                    aria-hidden="true"
                  />

                  {/* Layer 2: Top-Right Lighter Slate Blue Card (offset parallax) */}
                  <motion.div
                    style={{ x: layer2X, y: layer2Y }}
                    className="absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] bg-[#49698f] dark:bg-[#345376] translate-x-3.5 -translate-y-3.5 sm:translate-x-5 sm:-translate-y-5 shadow-md will-change-transform"
                    aria-hidden="true"
                  />

                  {/* Layer 3: Front Character Portrait Card */}
                  <motion.div
                    style={{
                      x: frontX,
                      y: frontY,
                      rotateX: frontRotateX,
                      rotateY: frontRotateY,
                    }}
                    className="relative h-full w-full rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-[#3b6a9c] via-[#275382] to-[#1c4473] border border-white/20 overflow-hidden shadow-2xl flex items-end justify-center will-change-transform"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-200/30 via-sky-300/10 to-transparent pointer-events-none" />
                    <img
                      src="/avatar.png"
                      alt="Hoàng Nam"
                      className="w-full h-full object-cover object-top select-none transition-transform duration-500 group-hover:scale-105 relative z-10"
                      loading="eager"
                      onError={(e) => {
                        e.currentTarget.src = '/favicon.svg';
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ============================================================ */}
          {/* FEATURED PROJECTS SECTION: Mép trên ló lên ở đáy viewport đầu */}
          {/* ============================================================ */}
          <section
            id="projects"
            className="w-full max-w-4xl lg:max-w-5xl mx-auto pt-8 pb-16 sm:pb-20 scroll-mt-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 border-t border-slate-200/70 dark:border-slate-800/70 pt-7">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#1E3A5F] dark:text-sky-400 uppercase mb-1.5">
                  {t.projects.label}
                </p>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-slate-100 tracking-tight">
                  {t.projects.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                {t.projects.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {t.projects.items.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: REVEAL_EASE, delay: idx * 0.06 }}
                  className={`group relative rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-[var(--surface)] ${
                    project.featured
                      ? 'border-[#1E3A5F]/25 dark:border-sky-500/30 shadow-sm'
                      : 'border-slate-200/80 dark:border-slate-800/80'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                          project.accent === 'emerald'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : project.accent === 'sky'
                              ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                              : 'bg-[#1E3A5F]/10 text-[#1E3A5F] dark:bg-sky-500/15 dark:text-sky-300'
                        }`}
                      >
                        {project.id === 'vntez' ? (
                          <img
                            src="/vntez-logo.png"
                            alt="vntez"
                            className="w-6 h-6 object-contain rounded"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          projectIcon(project.id)
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
                          title={t.projects.viewSource}
                          aria-label={`${project.name} GitHub`}
                        >
                          <FaGithub size={14} />
                        </a>
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-500 hover:text-[#1E3A5F] dark:hover:text-sky-400 hover:border-[#1E3A5F]/40 dark:hover:border-sky-400/50 transition-colors"
                          title={t.projects.viewLive}
                          aria-label={`${project.name} Live`}
                        >
                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      </div>
                    </div>

                    <div className="mb-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {project.tag}
                      </span>
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-slate-100 mt-0.5">
                        {project.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </main>

        {/* ============================================================ */}
        {/* FOOTER: Click-to-copy Email + Status */}
        {/* ============================================================ */}
        <footer className="relative z-10 w-full max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-8 pb-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-sm text-slate-600 dark:text-slate-400 shrink-0">
          {/* Left: Click-to-copy Email & Facebook */}
          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative inline-flex items-center gap-2 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title={t.hero.copyEmailHint}
              aria-label={t.hero.copyEmailHint}
            >
              {emailCopied ? (
                <Check size={16} className="text-emerald-500 shrink-0" />
              ) : (
                <Mail size={16} className="shrink-0" />
              )}
              <span className="font-mono text-xs sm:text-sm">{EMAIL}</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-sans font-medium transition-all duration-200 ${
                  emailCopied
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 opacity-100 scale-100'
                    : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 scale-95'
                }`}
              >
                {emailCopied ? t.hero.emailCopied : <Copy size={11} />}
              </span>
            </button>

            <a
              href="https://facebook.com/hnamhocit"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title="Facebook"
              aria-label="Facebook"
            >
              <FaFacebook size={17} />
            </a>
          </div>

          {/* Right: Est. Year & Location */}
          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500" />
            <span>{t.hero.statusText}</span>
          </div>
        </footer>

        {/* ============================================================ */}
        {/* VERIFIED CREDENTIALS MODAL */}
        {/* ============================================================ */}
        <AnimatePresence>
          {showCredentials && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-md"
              onClick={() => setShowCredentials(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.25, ease: REVEAL_EASE }}
                className="relative w-full max-w-3xl bg-[var(--surface)] border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 overflow-hidden max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between border-b border-[var(--border)] pb-4">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                        <Award size={18} />
                      </div>
                      <span>{t.credentialsModal.title}</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {t.credentialsModal.subtitle}
                    </p>
                  </div>

                  <button
                    onClick={() => setShowCredentials(false)}
                    className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                    title={t.credentialsModal.close}
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* 2x2 Executive Credential Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto pr-1">
                  {/* CARD 1: AWS SOLUTIONS ARCHITECT */}
                  <div className="relative rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/[0.05] via-transparent to-transparent p-5 flex flex-col justify-between hover:border-amber-500/60 hover:shadow-md transition-all group overflow-hidden">
                    <FaAws className="absolute -right-5 -bottom-5 w-32 h-32 text-amber-500/[0.06] dark:text-amber-400/[0.07] pointer-events-none transition-transform group-hover:scale-110" />
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-xs">
                          <FaAws size={24} />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{t.credentialsModal.verified}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                          {credentials[0]?.badge || 'AWS CERTIFIED'}
                        </span>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                          {credentials[0]?.name || 'AWS Certified Solutions Architect – Associate'}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {credentials[0]?.issuer} • {credentials[0]?.date}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono relative z-10">
                      <button
                        onClick={() => handleCopyCode(credentials[0]?.code || 'SAA-84920')}
                        className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-amber-600 transition-colors cursor-pointer"
                        title="Sao chép ID xác minh"
                      >
                        <span>
                          ID: <strong className="font-semibold">{credentials[0]?.code}</strong>
                        </span>
                        {copiedId === credentials[0]?.code ? (
                          <Check size={12} className="text-emerald-500" />
                        ) : (
                          <Copy size={12} className="opacity-60" />
                        )}
                      </button>
                      <span className="text-[11px] text-amber-700 dark:text-amber-400 font-sans font-medium">
                        {credentials[0]?.highlight}
                      </span>
                    </div>
                  </div>

                  {/* CARD 2: COMPTIA SECURITY+ */}
                  <div className="relative rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-transparent p-5 flex flex-col justify-between hover:border-indigo-500/60 hover:shadow-md transition-all group overflow-hidden">
                    <ShieldCheck className="absolute -right-5 -bottom-5 w-32 h-32 text-indigo-500/[0.06] dark:text-indigo-400/[0.07] pointer-events-none transition-transform group-hover:scale-110" />
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-xs">
                          <ShieldCheck size={22} />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{t.credentialsModal.verified}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                          {credentials[1]?.badge || 'COMPTIA SECURITY'}
                        </span>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                          {credentials[1]?.name || 'CompTIA Security+ (SY0-701)'}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {credentials[1]?.issuer} • {credentials[1]?.date}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono relative z-10">
                      <button
                        onClick={() => handleCopyCode(credentials[1]?.code || 'COMP001021')}
                        className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors cursor-pointer"
                        title="Sao chép ID xác minh"
                      >
                        <span>
                          ID: <strong className="font-semibold">{credentials[1]?.code}</strong>
                        </span>
                        {copiedId === credentials[1]?.code ? (
                          <Check size={12} className="text-emerald-500" />
                        ) : (
                          <Copy size={12} className="opacity-60" />
                        )}
                      </button>
                      <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-sans font-medium">
                        {credentials[1]?.highlight}
                      </span>
                    </div>
                  </div>

                  {/* CARD 3: STANFORD ONLINE MACHINE LEARNING */}
                  <div className="relative rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/[0.05] via-transparent to-transparent p-5 flex flex-col justify-between hover:border-purple-500/60 hover:shadow-md transition-all group overflow-hidden">
                    <Cpu className="absolute -right-5 -bottom-5 w-32 h-32 text-purple-500/[0.06] dark:text-purple-400/[0.07] pointer-events-none transition-transform group-hover:scale-110" />
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shadow-xs">
                          <Cpu size={22} />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{t.credentialsModal.verified}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block">
                          {credentials[2]?.badge || 'STANFORD ONLINE'}
                        </span>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                          {credentials[2]?.name || 'Machine Learning Specialization'}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {credentials[2]?.issuer} • {credentials[2]?.date}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono relative z-10">
                      <button
                        onClick={() => handleCopyCode(credentials[2]?.code || 'STAN-ML-9924')}
                        className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-purple-600 transition-colors cursor-pointer"
                        title="Sao chép ID xác minh"
                      >
                        <span>
                          ID: <strong className="font-semibold">{credentials[2]?.code}</strong>
                        </span>
                        {copiedId === credentials[2]?.code ? (
                          <Check size={12} className="text-emerald-500" />
                        ) : (
                          <Copy size={12} className="opacity-60" />
                        )}
                      </button>
                      <span className="text-[11px] text-purple-600 dark:text-purple-400 font-sans font-medium">
                        {credentials[2]?.highlight}
                      </span>
                    </div>
                  </div>

                  {/* CARD 4: SCRUM ALLIANCE CSM */}
                  <div className="relative rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.05] via-transparent to-transparent p-5 flex flex-col justify-between hover:border-emerald-500/60 hover:shadow-md transition-all group overflow-hidden">
                    <Workflow className="absolute -right-5 -bottom-5 w-32 h-32 text-emerald-500/[0.06] dark:text-emerald-400/[0.07] pointer-events-none transition-transform group-hover:scale-110" />
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-xs">
                          <Workflow size={22} />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{t.credentialsModal.verified}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                          {credentials[3]?.badge || 'SCRUM ALLIANCE'}
                        </span>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                          {credentials[3]?.name || 'Certified ScrumMaster® (CSM)'}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {credentials[3]?.issuer} • {credentials[3]?.date}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono relative z-10">
                      <button
                        onClick={() => handleCopyCode(credentials[3]?.code || 'CSM-001594832')}
                        className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors cursor-pointer"
                        title="Sao chép ID xác minh"
                      >
                        <span>
                          ID: <strong className="font-semibold">{credentials[3]?.code}</strong>
                        </span>
                        {copiedId === credentials[3]?.code ? (
                          <Check size={12} className="text-emerald-500" />
                        ) : (
                          <Copy size={12} className="opacity-60" />
                        )}
                      </button>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-sans font-medium">
                        {credentials[3]?.highlight}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono text-[11px]">{t.credentialsModal.escHint}</span>
                  <button
                    onClick={() => setShowCredentials(false)}
                    className="px-5 py-1.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-medium text-xs hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                  >
                    {t.credentialsModal.close}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
