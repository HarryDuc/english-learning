'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronRight, Globe, Menu, X } from 'lucide-react';
import Link from 'next/link';

interface ScrollHeaderProps {
  lng: string;
  navHome: string;
  navCourses: string;
  navCommunity: string;
  navBlog: string;
  navLogin: string;
  navStartLearning: string;
}

// --- Config ---
const SCROLL_RANGE = 160;         // px
const TARGET_MAX_WIDTH_PX = 1280; // max-w-7xl
const MARGIN_TOP_MAX = 12;        // px
const BORDER_RADIUS_MAX_DESKTOP = 9999; // pill on desktop
const BORDER_RADIUS_MAX_MOBILE = 20;   // gentle round on mobile
const SCALE_MIN = 0.96;
const LERP_FACTOR = 0.12;
const SHADOW_MAX = 16;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function ScrollHeader({
  lng,
  navHome,
  navCourses,
  navCommunity,
  navBlog,
  navLogin,
  navStartLearning,
}: ScrollHeaderProps) {
  const [rawProgress, setRawProgress] = useState(0);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0); // 0 = not yet hydrated
  const rafRef = useRef<number>(0);
  const smoothRef = useRef(0);

  // Hydrate viewport width once on mount — avoids SSR/client mismatch
  useEffect(() => {
    setViewportWidth(window.innerWidth);

    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Derived: only true after client hydration
  const isMobile = viewportWidth > 0 && viewportWidth < 768;

  // Scroll listener → raw progress (0–1)
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        rafRef.current = requestAnimationFrame(() => {
          const p = Math.min(window.scrollY / SCROLL_RANGE, 1);
          setRawProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Lerp loop — smooths raw progress at 60fps
  useEffect(() => {
    let running = true;

    const lerpLoop = () => {
      if (!running) return;
      smoothRef.current += (rawProgress - smoothRef.current) * LERP_FACTOR;
      setSmoothProgress(smoothRef.current);
      rafRef.current = requestAnimationFrame(lerpLoop);
    };

    rafRef.current = requestAnimationFrame(lerpLoop);
    return () => {
      running = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [rawProgress]);

  // Lock body scroll & close menu on resize to desktop
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const e = easeOutCubic(smoothProgress);

  // --- Responsive-aware calculations ---
  const brMax = isMobile ? BORDER_RADIUS_MAX_MOBILE : BORDER_RADIUS_MAX_DESKTOP;

  const vw = viewportWidth || 1440; // fallback for SSR (renders at 0 progress anyway)
  const targetWidthPercent = (TARGET_MAX_WIDTH_PX / vw) * 100;
  const maxWidth = 100 - (100 - targetWidthPercent) * e;
  const marginTop = MARGIN_TOP_MAX * e;
  const borderRadius = brMax * e;
  const scale = 1 - (1 - SCALE_MIN) * e;
  const logoIconScale = 1 - e * 0.08;
  const shadowBlur = SHADOW_MAX * e;

  // Padding: slightly tighter when scrolled
  const py = 12 - 3 * e;       // 12 → 9
  const pxDesktop = 24 - 6 * e; // 24 → 18
  const pxMobile = 16 - 4 * e;  // 16 → 12

  const navLinks = [
    { label: navHome, href: '#home', active: true },
    { label: navCourses, href: '#features' },
    { label: navCommunity, href: '#community' },
    { label: navBlog, href: '#blog' },
  ];

  return (
    <>
      <header
        style={{
          maxWidth: `${Math.max(targetWidthPercent, maxWidth)}%`,
          marginLeft: 'auto',
          marginRight: 'auto',
          left: 0,
          right: 0,
          marginTop: `${marginTop}px`,
          borderRadius: `${borderRadius}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          boxShadow: `0 ${Math.round(shadowBlur / 3)}px ${Math.round(shadowBlur)}px rgba(0,0,0,${(0.08 * e).toFixed(3)})`,
        }}
        className="fixed top-0 z-50 border border-slate-200 bg-white/95 backdrop-blur-md"
      >
        {/* Main bar */}
        <div
          style={{ padding: `${py}px ${isMobile ? pxMobile : pxDesktop}px` }}
          className="mx-auto flex items-center justify-between"
        >
          {/* Logo */}
          <Link href={`/${lng}`} className="flex items-center gap-2 shrink-0">
            <img
              src="/logo/speakflow_icon_no_bg.png"
              alt="SpeakFlow"
              className="h-7 w-auto sm:h-8"
              style={{ transform: `scale(${logoIconScale})` }}
            />
            <span className="text-base font-bold text-sky-500 whitespace-nowrap sm:text-lg">
              SpeakFlow
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-slate-900 ${
                  link.active ? 'text-blue-600 font-semibold' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900">
              <Globe className="h-4 w-4" />
              <span>VI</span>
              <ChevronRight className="h-3 w-3 rotate-90" />
            </button>
            <Link
              href={`/${lng}/login`}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              {navLogin}
            </Link>
            <Link
              href={`/${lng}/dashboard`}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {navStartLearning}
            </Link>
          </div>

          {/* Mobile Right: just hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition active:bg-slate-100"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown — slides from header bar */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-slate-100 px-4 pb-5 pt-3 space-y-0.5">
            {/* Nav links */}
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition active:bg-slate-50 ${
                  link.active
                    ? 'text-blue-600'
                    : 'text-slate-700'
                }`}
              >
                {link.label}
                {link.active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                )}
              </a>
            ))}

            {/* Divider + actions */}
            <div className="pt-3 mt-3 space-y-2 border-t border-slate-100">
              <button className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-slate-700 active:bg-slate-50">
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-slate-400" />
                  Tiếng Việt
                </span>
                <ChevronRight className="h-4 w-4 rotate-90 text-slate-400" />
              </button>

              <Link
                href={`/${lng}/login`}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-[15px] font-medium text-slate-700 text-center hover:bg-slate-50 active:bg-slate-100 transition"
              >
                {navLogin}
              </Link>

              <Link
                href={`/${lng}/dashboard`}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl bg-blue-600 px-4 py-3.5 text-center text-[15px] font-semibold text-white shadow-sm shadow-blue-200 hover:bg-blue-700 active:bg-blue-800 transition"
              >
                {navStartLearning}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay when mobile menu open */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
