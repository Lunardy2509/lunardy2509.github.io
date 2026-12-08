// File: components/contact.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Mail, Github, Linkedin, Clock } from 'lucide-react';
import { useTranslation } from '../lib/i18n';

type Locale = 'en' | 'zh-TW';

function getLocalTimeString() {
  const date = new Date();
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  const localTime = new Date(utc + 8 * 3600000);
  return localTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export default function Contact({
  t,
  locale,
}: {
  t: (key: string) => string;
  locale: Locale;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => setTime(getLocalTimeString());
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div
          className="text-center"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-border bg-card/50 text-accent text-sm font-medium mb-8">
            {t("contact_title")}
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-8 tracking-tight text-shadow-glow">
            {t("contact_heading")}
          </h2>

          <div className="mb-12 flex justify-center">
            <a
              href="mailto:ferdilunardy@gmail.com"
              className="inline-flex items-center gap-2 text-lg md:text-xl text-muted-foreground hover:text-primary transition-colors duration-300 group"
            >
              <Mail className="w-5 h-5 group-hover:text-primary" />
              <span>ferdilunardy@gmail.com</span>
            </a>
          </div>

          {/* ORCID */}
          <div className="mb-12 flex justify-center">
            <a
              href="https://orcid.org/0009-0002-0645-1796"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors group"
            >
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground group-hover:text-accent-foreground">
                {t("orcid_label")}
              </span>
              <span className="text-muted-foreground group-hover:text-accent-foreground">
                0009-0002-0645-1796
              </span>
            </a>
          </div>

          <div className="bg-card/50 backdrop-blur rounded-2xl p-8 shadow-xl border border-border/50">
            <p className="text-muted-foreground mb-6 text-left">
              {t("contact_built_with")}{" "}
              <span className="font-medium text-primary">Next.js</span>,{" "}
              styled using <span className="font-medium text-primary">Tailwind CSS</span>, and{" "}
              {t("contact_deployed")}{" "}
              <span className="font-medium text-primary">GitHub Pages</span>.
            </p>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Ferdinand Lunardy
              </p>
              {time && (
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {time} {locale === 'en' ? t('contact_taipei') : '台北 GMT+8'}
                </p>
              )}
            </div>
          </div>

          {/* Social row */}
          <div className="flex justify-center gap-6 mt-10">
            <a
              href="https://github.com/Lunardy2509"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/ferdinand-lunardy-503648219/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://orcid.org/0009-0002-0645-1796"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              <span className="text-[10px] font-bold tracking-tighter">ORCID</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
