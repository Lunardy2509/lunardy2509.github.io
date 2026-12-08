// File: components/header.tsx
"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";

type Locale = "en" | "zh-TW";

const navItems = [
  { key: "home", label: "nav_home" },
  { key: "about", label: "nav_about" },
  { key: "projects", label: "nav_projects" },
  { key: "contact", label: "nav_contact" },
];

interface HeaderProps {
  t: (key: string) => string;
  locale: Locale;
}

export default function Header({ t, locale }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Brand */}
            <div className="flex items-center gap-2 cursor-default select-none group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25 group-hover:rotate-12 transition-transform duration-300">
                <span className="text-[10px] font-black tracking-wider text-primary-foreground">IC</span>
              </div>
              <div className="text-left">
                <div className="font-bold text-lg sm:text-xl text-foreground tracking-tight">
                  Ferdinand Lunardy
                </div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  IC Design Engineer
                </div>
              </div>
            </div>

            {/* Controls: Theme + Language */}
            <div className="flex items-center gap-2">
              <ThemeSwitcher />
              <LanguageSwitcher locale={locale} />
            </div>

            {/* Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="text-gray-700 focus:outline-none md:hidden"
              aria-label="Open Menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Right Slide-In Overlay Menu (mobile) */}
      <div
        className={clsx(
          "fixed inset-y-0 right-0 w-4/5 max-w-sm bg-background border-l border-border text-foreground z-[999] transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="h-full flex flex-col px-6 py-8">
          {/* Close Button */}
          <div className="flex justify-end mb-10">
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close Menu"
            >
              <X size={32} />
            </button>
          </div>

          {/* Theme + Language in mobile menu too */}
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
            <ThemeSwitcher />
            <LanguageSwitcher locale={locale} />
          </div>

          {/* Nav Links */}
          <div className="flex flex-col space-y-1 text-lg">
            {navItems.map((item, index) => (
              <React.Fragment key={item.key}>
                <a
                  href={`#${item.key}`}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-2 rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {t(item.label)}
                </a>
                {index < navItems.length - 1 && (
                  <div className="border-b border-border" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
