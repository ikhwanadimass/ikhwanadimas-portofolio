
"use client"

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50 pt-32 pb-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8 lg:col-span-2">
            <Link href="/" className="text-4xl font-headline font-black flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white rotate-12">IA</div>
              <span className="text-gradient">IkhwanAdimas</span>
            </Link>
            <p className="text-xl text-muted-foreground max-w-md leading-relaxed font-medium">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/ikhwanadimass" target="_blank" className="h-14 w-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500 hover:rotate-6">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/ikhwanadimas/" target="_blank" className="h-14 w-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500 hover:rotate-6">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://instagram.com/ikhwanadimass" target="_blank" className="h-14 w-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500 hover:rotate-6">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-xs uppercase tracking-[0.3em]">Links</h4>
            <ul className="space-y-4 text-lg text-muted-foreground font-bold">
              <li><Link href="#about" className="hover:text-primary transition-colors">{t.nav.about}</Link></li>
              <li><Link href="#experience" className="hover:text-primary transition-colors">{t.nav.experience}</Link></li>
              <li><Link href="#education" className="hover:text-primary transition-colors">{t.nav.education}</Link></li>
              <li><Link href="#contact" className="hover:text-primary transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-8 text-sm font-black uppercase tracking-widest text-muted-foreground">
          <p>© {currentYear} IkhwanAdimas.</p>
          <p className="flex items-center gap-2 uppercase tracking-widest font-black text-[10px]">
            Informatics Engineering Student
          </p>
        </div>
      </div>
    </footer>
  );
}
