
"use client"

import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="space-y-6 text-center">
            <div className="inline-flex h-14 w-14 rounded-2xl bg-primary/10 items-center justify-center text-primary mb-4 animate-float">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
              {t.about.title}
            </h2>
            <div className="max-w-2xl mx-auto text-lg md:text-2xl text-muted-foreground leading-relaxed font-medium">
              <p>{t.about.description_1}</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-8">
            {[
              { val: '10+', label: t.about.stats.events },
              { val: '4+', label: t.about.stats.projects },
              { val: '5+', label: t.about.stats.products },
              { val: '3.87', label: t.about.stats.gpa },
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className="glass p-8 md:p-10 rounded-[2.5rem] border-none group hover:bg-primary/5 transition-all duration-500 text-center"
              >
                <p className="text-4xl md:text-5xl font-black text-primary group-hover:scale-110 transition-transform duration-500">
                  {stat.val}
                </p>
                <p className="text-[10px] md:text-xs text-muted-foreground font-black uppercase tracking-widest mt-3">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
