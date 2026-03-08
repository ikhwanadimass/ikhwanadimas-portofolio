
"use client"

import React from 'react';
import { LANGUAGES } from '@/data/portfolio';
import { Globe } from 'lucide-react';

export function Languages() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto glass-card p-12 rounded-[3rem] text-center space-y-8 relative overflow-hidden">
          {/* Subtle background icon */}
          <Globe className="absolute -bottom-10 -right-10 h-48 w-48 text-primary/5 -z-0" />
          
          <div className="space-y-2 relative z-10">
            <h2 className="text-3xl font-bold">Bahasa & Komunikasi</h2>
            <p className="text-muted-foreground">Kemampuan saya dalam berkomunikasi untuk kolaborasi global.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-10 relative z-10">
            {LANGUAGES.map((lang, idx) => (
              <div key={idx} className="space-y-2">
                <p className="text-3xl font-bold text-gradient">{lang.name}</p>
                <div className="px-4 py-1 bg-primary/10 rounded-full text-primary text-sm font-bold border border-primary/20">
                  {lang.level}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-border relative z-10">
            <p className="italic text-muted-foreground">"Effective communication is the bridge between confusion and clarity."</p>
          </div>
        </div>
      </div>
    </section>
  );
}
