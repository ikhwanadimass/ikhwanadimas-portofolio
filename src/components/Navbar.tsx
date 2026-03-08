
"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Download, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.experience, href: '#experience' },
    { name: t.nav.education, href: '#education' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500",
      scrolled ? "glass py-3 shadow-2xl" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-headline font-extrabold tracking-tighter flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white rotate-12 group-hover:rotate-0 transition-transform">IA</div>
          <span className="text-gradient">IkhwanAdimas</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-sm font-semibold hover:text-primary transition-all hover:translate-y-[-2px]">
              {link.name}
            </Link>
          ))}
          
          <div className="flex items-center gap-4 border-l pl-6 border-border">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('id')} className={language === 'id' ? 'bg-muted font-bold' : ''}>
                  Bahasa Indonesia
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('en')} className={language === 'en' ? 'bg-muted font-bold' : ''}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <ThemeToggle />
            
            <Button asChild size="sm" className="rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
              <a href="/Ikhwan_Adimas_CV.pdf" download="Ikhwan_Adimas_CV.pdf">
                <Download className="mr-2 h-4 w-4" /> {t.nav.cv}
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle />
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-foreground">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden glass absolute top-full left-0 w-full py-8 px-6 flex flex-col gap-6 animate-in slide-in-from-top duration-500 border-b">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-xl font-bold border-b border-border/50 pb-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex justify-between items-center py-4">
             <span className="font-bold">Language</span>
             <div className="flex gap-2">
               <Button variant={language === 'id' ? 'default' : 'outline'} size="sm" onClick={() => setLanguage('id')}>ID</Button>
               <Button variant={language === 'en' ? 'default' : 'outline'} size="sm" onClick={() => setLanguage('en')}>EN</Button>
             </div>
          </div>
          <Button asChild className="w-full h-14 rounded-2xl text-lg font-bold">
            <a href="/Ikhwan_Adimas_CV.pdf" download="Ikhwan_Adimas_CV.pdf" onClick={() => setIsOpen(false)}>
              <Download className="mr-2 h-5 w-5" /> {t.nav.cv}
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}
