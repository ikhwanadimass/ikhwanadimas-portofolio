
"use client"

import React from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  const heroImage = PlaceHolderImages.find(i => i.id === 'hero-image');

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-10%] left-[-5%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-primary/10 rounded-full blur-[80px] md:blur-[150px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[350px] h-[350px] md:w-[700px] md:h-[700px] bg-secondary/10 rounded-full blur-[100px] md:blur-[180px] -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-8 md:space-y-12 text-center lg:text-left">
          <div className="space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 md:px-5 md:py-2 rounded-full glass border-primary/20 text-primary text-[10px] md:text-xs font-black uppercase tracking-[0.2em] animate-in slide-in-from-left duration-700">
              <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-primary"></span>
              </span>
              {t.hero.badge}
            </div>
            
            <div className="space-y-2 md:space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.9] tracking-tighter">
                {t.hero.title} <br />
                <span className="text-gradient drop-shadow-sm">{t.hero.subtitle}</span>
              </h1>
            </div>

            <p className="text-lg md:text-2xl lg:text-3xl font-headline font-extrabold text-foreground/90 border-l-4 lg:border-l-8 border-primary pl-4 lg:pl-8 py-1 lg:py-2 text-left lg:text-left inline-block lg:block">
              {t.hero.roles}
            </p>
            
            <p className="text-base md:text-xl text-muted-foreground max-w-lg leading-relaxed font-medium mx-auto lg:mx-0">
              {t.hero.description}
            </p>
          </div>
        </div>

        <div className="relative group flex justify-center lg:justify-end mt-12 lg:mt-0">
          {/* Main Photo Container */}
          <div className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[480px] aspect-[4/5] rounded-[3rem] md:rounded-[5rem] overflow-hidden border-[8px] md:border-[12px] border-white dark:border-slate-900 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] z-10 transition-transform duration-700 group-hover:scale-[1.02]">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt="Muhammad Ikhwan Adimas Sunjani" 
                fill 
                priority
                className="object-cover group-hover:scale-110 transition-transform duration-[1500ms] ease-out" 
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 400px, 480px"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          {/* GPA Badge */}
          <div className="absolute -bottom-6 -right-2 md:-bottom-12 md:-right-6 glass p-6 md:p-10 rounded-[2.5rem] md:rounded-[4rem] shadow-2xl z-20 animate-float border-primary/20 backdrop-blur-2xl">
            <p className="font-headline font-black text-3xl md:text-5xl text-primary leading-none tracking-tighter">3.87</p>
            <p className="text-[8px] md:text-[10px] text-muted-foreground font-black uppercase tracking-[0.25em] mt-2 md:mt-3">{t.about.stats.gpa} Informatics</p>
          </div>

          {/* Decorative Terminal - hidden on mobile */}
          <div className="absolute top-12 -left-8 md:top-24 md:-left-16 glass p-4 md:p-6 rounded-[2rem] md:rounded-[3rem] shadow-2xl z-20 animate-float [animation-delay:1.5s] hidden sm:block border-primary/10">
             <div className="flex gap-2 mb-3 md:mb-5">
               <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-red-500/80" />
               <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-yellow-500/80" />
               <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-green-500/80" />
             </div>
             <p className="font-mono text-xs md:text-sm font-bold text-primary opacity-80">&gt; npm run develop</p>
             <p className="font-mono text-[10px] md:text-xs font-medium text-muted-foreground mt-1 md:mt-2 opacity-60">Ready in 2.4s</p>
          </div>
        </div>
      </div>
    </section>
  );
}
