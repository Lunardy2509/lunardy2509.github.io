// File: components/header.tsx
"use client";
import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import { Locale } from "../lib/i18n";

const navItems = [
  { key: "home", label: "nav_home" },
  { key: "about", label: "nav_about" },
  { key: "projects", label: "nav_projects" },
  { key: "contact", label: "nav_contact" },
] as const;

interface HeaderProps {
  t: (key: string) => string;
  locale: Locale;
  onLocaleChange?: (next: Locale) => void;
}

export default function Header({ t, locale, onLocaleChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.key);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = "home";
      for (const el of elements) {
        if (el.offsetTop <= scrollY) {
          current = el.id;
        }
      }
      // If near page bottom, activate Contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = "contact";
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    key: string
  ) => {
    e.preventDefault();
    setActiveSection(key);
    setIsOpen(false);
    const target = document.getElementById(key);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border/80 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 gap-4">
            {/* Brand */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center gap-2.5 select-none group shrink-0"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform duration-300">
                <span className="text-[11px] font-black tracking-wider text-primary-foreground">
                  FL
                </span>
              </div>
              <div className="text-left">
                <div className="font-bold text-base sm:text-lg text-foreground tracking-tight leading-tight">
                  Ferdinand Lunardy
                </div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  {t("header_role")}
                </div>
              </div>
            </a>

            {/* Desktop Tab Bar */}
            <div
              role="tablist"
              aria-label="Page sections"
              className="hidden md:flex items-center gap-1 p-1 rounded-full bg-card/70 border border-border/80 backdrop-blur-md shadow-sm"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.key;
                return (
                  <a
                    key={item.key}
                    role="tab"
                    aria-selected={isActive}
                    href={`#${item.key}`}
                    onClick={(e) => handleNavClick(e, item.key)}
                    className={clsx(
                      "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                    )}
                  >
                    {t(item.label)}
                  </a>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <ThemeSwitcher />
              <LanguageSwitcher locale={locale} onLocaleChange={onLocaleChange} />
              <button
                onClick={() => setIsOpen(true)}
                className="p-2 rounded-lg text-foreground hover:bg-secondary transition-colors focus:outline-none md:hidden"
                aria-label="Open Menu"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[998] md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Right Slide-In Overlay Menu (mobile) */}
      <div
        className={clsx(
          "fixed inset-y-0 right-0 w-4/5 max-w-xs bg-background border-l border-border text-foreground z-[999] transform transition-transform duration-300 ease-in-out md:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="h-full flex flex-col px-6 py-6">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
            <span className="font-semibold text-foreground tracking-tight">
              Ferdinand Lunardy
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Close Menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  onClick={(e) => handleNavClick(e, item.key)}
                  className={clsx(
                    "block py-3 px-4 rounded-xl text-base font-medium transition-colors",
                    isActive
                      ? "bg-primary/15 text-primary border border-primary/30"
                      : "text-foreground hover:bg-secondary"
                  )}
                >
                  {t(item.label)}
                </a>
              );
            })}
          </div>

          <div className="mt-auto pt-6 border-t border-border flex items-center gap-3">
            <ThemeSwitcher />
            <LanguageSwitcher locale={locale} onLocaleChange={onLocaleChange} />
          </div>
        </div>
      </div>
    </>
  );
}
