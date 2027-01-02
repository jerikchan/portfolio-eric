"use client";

import { useLandingPage } from "@/context/landing_page_context";
import { Menu, X } from "@/lib/icons";

import { AnimatePresence, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import NavLinks, {
  sectionNavigation,
  type Sections,
} from "@/components/navigation/nav_links";

import { allFeaturesLoader, themeButtonLoader } from "@/lib/lazy_loaders";
import dynamic from "next/dynamic";
import LogoLink from "./logo_link";
import Link from 'next/link';
import { contentByLocale } from '@/resources/content';

const DarkThemeTogle = dynamic(themeButtonLoader, {
  ssr: false,
});

export default function Navigation({ sections }: { sections: Sections }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { activeSection, setNavBarHeight } = useLandingPage();
  const pathname = usePathname();
  const locale = pathname === '/zh-CN' || pathname.startsWith('/zh-CN/') ? 'zh-CN' : 'en';
  const copy = contentByLocale[locale];
  const navSections = sections.map((section) => ({
    ...section,
    label: (section.id === 'hero' ? copy.nav.home : copy.nav[section.id as keyof typeof copy.nav]) ?? section.label,
    path: section.id === 'projects' ? (locale === 'en' ? '/projects' : '/zh-CN/projects') : '/',
  }));
  const languageHref = locale === 'en' ? (pathname === '/' ? '/zh-CN' : `/zh-CN${pathname}`) : (pathname.replace(/^\/zh-CN/, '') || '/');

  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => {
      setNavBarHeight(entry.borderBoxSize[0].blockSize);
    });

    if (ref.current) {
      ro.observe(ref.current);
    }
    return () => ro.disconnect();
  }, [setNavBarHeight]);

  const navItemInfo = (section: Sections[number]) => {
    return sectionNavigation(section, pathname, activeSection);
  };

  return (
    <LazyMotion features={allFeaturesLoader} strict>
      <m.header
        ref={ref}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="blackbox-nav sticky w-full top-0 z-50 bg-surface-raised/90 backdrop-blur-md border-b border-border"
      >
        <nav className="blackbox-nav-inner mx-auto px-5 h-14 flex items-center justify-between">
          <LogoLink />
          {/* Desktop Menu */}
          <NavLinks
            sections={navSections}
            sectionNavigation={navItemInfo}
            className="hidden lg:flex items-center gap-6 text-sm font-mono"
          >
            <m.div
              layoutId="active-indicator"
              initial={false}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 30,
              }}
              style={{ originY: "0px" }}
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--cyan)]"
            ></m.div>
          </NavLinks>

          <div className="flex items-center gap-3">
            <DarkThemeTogle />
            <Link className="text-xs font-mono text-muted-foreground hover:text-foreground" href={languageHref} aria-label={locale === 'en' ? 'Switch to Chinese' : 'Switch to English'}>{locale === 'en' ? '中文' : 'EN'}</Link>
            <Link className="text-xs text-muted-foreground hover:text-foreground hidden sm:inline" href={locale === 'en' ? '/resume' : '/zh-CN/resume'}>{copy.nav.resume}</Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden relative text-muted-foreground hover:text-foreground p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="blackbox-mobile-menu"
              aria-label={locale === 'en' ? 'Toggle menu' : '切换菜单'}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
              {/* Mobile Menu */}
              <AnimatePresence>
                {isMenuOpen && (
                  <m.nav
                    id="blackbox-mobile-menu"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label={locale === 'en' ? 'Mobile menu' : '移动端菜单'}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="lg:hidden absolute right-4 top-full bg-background border border-border px-6 py-4 shadow-lg"
                  >
                    <NavLinks
                      sections={navSections}
                      sectionNavigation={navItemInfo}
                      className="flex flex-col gap-3 text-sm"
                    ></NavLinks>
                    <Link className="block mt-4 border-t border-border pt-3 text-sm" href={locale === 'en' ? '/resume' : '/zh-CN/resume'}>{copy.nav.resume}</Link>
                  </m.nav>
                )}
              </AnimatePresence>
          </div>
        </nav>
      </m.header>
    </LazyMotion>
  );
}

