
"use client"

import React, { useState } from 'react';
import { EXPERIENCES, VOLUNTEERING } from '@/data/portfolio';
import { Calendar, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';
import { Experience as ExperienceType } from '@/types/portfolio';

export function Experience() {
  const { t, language } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderExperienceList = (list: ExperienceType[]) => (
    <div className="space-y-6">
      {list.map((exp) => (
        <div key={exp.id} className="group">
          <div className={cn(
            "glass p-8 md:p-10 rounded-[2.5rem] border-none transition-all duration-500",
            expandedId === exp.id ? "bg-primary/5 shadow-inner" : "hover:bg-primary/5"
          )}>
            <div 
              className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer"
              onClick={() => toggleExpand(exp.id)}
            >
              <div className="flex gap-6 items-center">
                 <div className="h-16 w-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Briefcase className="h-7 w-7" />
                 </div>
                 <div className="space-y-1">
                    <h3 className="text-2xl md:text-3xl font-black tracking-tight group-hover:text-primary transition-colors">
                      {language === 'id' ? exp.role : exp.roleEn}
                    </h3>
                    <p className="text-lg font-bold text-muted-foreground">
                      {language === 'id' ? exp.company : exp.companyEn}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest">
                      <Calendar className="h-3 w-3" />
                      {exp.period.replace('Present', t.experience.present)}
                    </div>
                 </div>
              </div>
              <Button variant="ghost" className="rounded-full h-12 w-12 p-0">
                {expandedId === exp.id ? <ChevronUp className="h-6 w-6" /> : <ChevronDown className="h-6 w-6" />}
              </Button>
            </div>

            {expandedId === exp.id && (
              <div className="mt-8 pt-8 border-t border-primary/10 animate-in slide-in-from-top-4 duration-500 space-y-4">
                <p className="text-lg font-bold text-foreground">
                  {language === 'id' ? exp.summary : exp.summaryEn}
                </p>
                <ul className="space-y-4">
                  {(language === 'id' ? exp.details : exp.detailsEn)?.map((detail: string, i: number) => (
                    <li key={i} className="flex gap-4 text-lg text-muted-foreground font-medium leading-relaxed">
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-3" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section id="experience" className="py-32 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="professional" className="w-full">
            <div className="flex flex-col items-center mb-24 space-y-10">
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-center">
                {t.experience.title}
              </h2>
              <TabsList className="grid w-full max-w-md grid-cols-2 h-16 rounded-3xl p-2 glass border-none">
                <TabsTrigger value="professional" className="rounded-2xl font-black uppercase tracking-widest text-xs">
                  {t.experience.professional}
                </TabsTrigger>
                <TabsTrigger value="volunteering" className="rounded-2xl font-black uppercase tracking-widest text-xs">
                  {t.experience.volunteering}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="professional" className="animate-in fade-in duration-500">
              {renderExperienceList(EXPERIENCES)}
            </TabsContent>

            <TabsContent value="volunteering" className="animate-in fade-in duration-500">
              {renderExperienceList(VOLUNTEERING)}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
