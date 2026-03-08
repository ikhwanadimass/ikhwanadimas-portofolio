
"use client"

import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Decorative Blob for Contact - Responsive Size */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-[600px] aspect-square bg-primary/5 rounded-full blur-[80px] md:blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto space-y-12 md:space-y-20">
          <div className="text-center space-y-4 md:space-y-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
              {t.contact.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-4 md:gap-6">
            <a 
              href="mailto:saudaraikhwanadimas6@gmail.com" 
              className="glass p-5 md:p-10 rounded-[2rem] md:rounded-[3rem] flex items-center gap-4 md:gap-8 group hover:bg-primary/5 transition-all duration-500 border-none w-full"
            >
              <div className="h-12 w-12 md:h-20 md:w-20 rounded-2xl md:rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-primary/5 shrink-0">
                <Mail className="h-5 w-5 md:h-8 md:w-8" />
              </div>
              <div className="space-y-0.5 md:space-y-1 text-left min-w-0 flex-1">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] md:tracking-[0.3em]">{t.contact.form.email}</p>
                <p className="text-sm sm:text-lg md:text-2xl font-black tracking-tight group-hover:text-primary transition-colors break-all sm:break-normal">
                  saudaraikhwanadimas6@gmail.com
                </p>
              </div>
            </a>
            
            <a 
              href="https://www.google.com/maps/search/Depok,+Indonesia" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glass p-5 md:p-10 rounded-[2rem] md:rounded-[3rem] flex items-center gap-4 md:gap-8 group hover:bg-primary/5 transition-all duration-500 border-none w-full"
            >
              <div className="h-12 w-12 md:h-20 md:w-20 rounded-2xl md:rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-xl shadow-primary/5 shrink-0">
                <MapPin className="h-5 w-5 md:h-8 md:w-8" />
              </div>
              <div className="space-y-0.5 md:space-y-1 text-left min-w-0">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] md:tracking-[0.3em]">Lokasi / Location</p>
                <p className="text-sm sm:text-lg md:text-2xl font-black tracking-tight group-hover:text-primary transition-colors">
                  Kota Depok, Indonesia
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
