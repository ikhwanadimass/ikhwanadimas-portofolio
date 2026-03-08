
"use client"

import React from 'react';
import { EDUCATION } from '@/data/portfolio';
import Image from 'next/image';
import { GraduationCap, Award, BookOpen, Bookmark, Sparkles, FileBadge } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function EducationAndAwards() {
  const { t, language } = useLanguage();

  const certifications = [
    { title: 'Social Media Management for Digital Brands', issuer: 'DTS Komdigi', date: 'Okt 2025', id: '22910025850-9318' },
    { title: 'Uji Kemahiran Berbahasa Indonesia', issuer: 'Badan Bahasa', date: 'Jul 2025', id: 'SD-BB-1020281' }
  ];

  const awards = [
    { title: 'Juara 2 Matematika Terintegrasi', issuer: 'KSM Kota Depok', date: 'Jul 2023' },
    { title: '200 Penyair Terbaik - Ukiyo Poetry', issuer: 'Bangkit Literasi', date: 'Okt 2022' }
  ];

  const publications = [
    {
      title: 'Kita yang Tidak Menua',
      type: 'Antologi Puisi (Memory)',
      publisher: 'Ukiyo Note, Bangkit Literasi Indonesia',
      date: 'Nov 2022',
      description: 'Kontributor terpilih dalam proyek kolaborasi 200 halaman.'
    }
  ];

  return (
    <section id="education" className="py-32 relative overflow-hidden bg-slate-50/30 dark:bg-slate-900/10">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Standalone Education Section */}
        <div className="space-y-12 mb-32">
          <div className="text-center space-y-4">
            <div className="inline-flex h-12 w-12 rounded-2xl bg-primary/10 items-center justify-center text-primary mb-2">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h2 className="text-5xl font-black tracking-tighter">{t.nav.education}</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="glass p-10 rounded-[3rem] border-none group hover:bg-primary/5 transition-all relative overflow-hidden">
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                  <div className="relative w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white dark:border-slate-800 bg-white p-4 shrink-0 shadow-xl group-hover:rotate-6 transition-transform">
                    <Image src={edu.logo} alt={edu.institution} fill className="object-contain p-2" />
                  </div>
                  <div className="space-y-4 text-center md:text-left">
                    <span className="text-xs font-black text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">{edu.period}</span>
                    <h3 className="text-2xl md:text-3xl font-black leading-tight">{language === 'id' ? edu.degree : edu.degreeEn}</h3>
                    <p className="text-xl font-bold text-muted-foreground">{edu.institution}</p>
                    
                    {edu.stats && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 text-primary font-black text-sm">
                        <Sparkles className="h-4 w-4" />
                        {edu.stats.label === 'GPA' || edu.stats.label === 'IPK' ? t.about.stats.gpa : t.education.avg_score}: {edu.stats.value}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Navigation Section */}
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-black tracking-tighter mb-12">Pencapaian & Sertifikasi</h2>
            
            <Tabs defaultValue="certs" className="w-full">
              <div className="flex justify-center mb-16">
                <TabsList className="grid w-full max-w-2xl grid-cols-3 h-16 rounded-3xl p-2 glass border-none">
                  <TabsTrigger value="certs" className="rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs">
                    {t.education.certs}
                  </TabsTrigger>
                  <TabsTrigger value="awards" className="rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs">
                    {t.education.awards}
                  </TabsTrigger>
                  <TabsTrigger value="pubs" className="rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs">
                    {t.education.publication}
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Certifications Content */}
              <TabsContent value="certs" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid md:grid-cols-2 gap-6">
                  {certifications.map((item, idx) => (
                    <div key={idx} className="glass p-8 rounded-[2.5rem] border-none group hover:bg-primary/5 transition-all text-left">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-3">
                          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-2">
                            <FileBadge className="h-6 w-6" />
                          </div>
                          <h4 className="text-2xl font-black leading-tight">{item.title}</h4>
                          <p className="text-lg font-bold text-muted-foreground">{item.issuer}</p>
                          <p className="text-xs font-mono text-muted-foreground/60">ID: {item.id}</p>
                        </div>
                        <span className="text-xs font-black bg-primary/10 text-primary px-3 py-1 rounded-full whitespace-nowrap">{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Awards Content */}
              <TabsContent value="awards" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid md:grid-cols-2 gap-6">
                  {awards.map((item, idx) => (
                    <div key={idx} className="glass p-8 rounded-[2.5rem] border-none group hover:bg-orange-500/5 transition-all text-left">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-3">
                          <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 mb-2">
                            <Award className="h-6 w-6" />
                          </div>
                          <h4 className="text-2xl font-black leading-tight">{item.title}</h4>
                          <p className="text-lg font-bold text-muted-foreground">{item.issuer}</p>
                        </div>
                        <span className="text-xs font-black bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full whitespace-nowrap">{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Publications Content */}
              <TabsContent value="pubs" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="max-w-3xl mx-auto">
                  {publications.map((item, idx) => (
                    <div key={idx} className="glass p-10 rounded-[3rem] border-none group hover:bg-accent/5 transition-all text-left relative overflow-hidden">
                      <Bookmark className="absolute -top-10 -right-10 h-40 w-40 text-accent/5" />
                      <div className="flex gap-6 items-center mb-6">
                        <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                          <BookOpen className="h-7 w-7" />
                        </div>
                        <div>
                          <h4 className="text-3xl font-black leading-tight">{item.title}</h4>
                          <p className="text-accent font-bold">{item.type}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                          {item.description}
                        </p>
                        <div className="pt-6 border-t border-accent/10 flex justify-between items-center">
                          <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">
                            {item.publisher}
                          </p>
                          <span className="text-xs font-black bg-accent/10 text-accent px-4 py-1 rounded-full">
                            {item.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

      </div>
    </section>
  );
}
