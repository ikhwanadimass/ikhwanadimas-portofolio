
"use client"

import React, { useState } from 'react';
import { PROJECTS } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ExternalLink, Play, Instagram } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'design' | 'video' | 'web'>('all');

  const filteredProjects = PROJECTS.filter(p => filter === 'all' || p.category === filter);

  const categories = [
    { id: 'all', label: t.projects.categories.all },
    { id: 'design', label: t.projects.categories.design },
    { id: 'video', label: t.projects.categories.video },
    { id: 'web', label: t.projects.categories.web },
  ];

  return (
    <section id="projects" className="py-32 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">
            {t.projects.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <Button 
              key={cat.id}
              variant={filter === cat.id ? 'default' : 'outline'} 
              onClick={() => setFilter(cat.id as any)}
              className="rounded-2xl px-8 h-12 font-black text-sm uppercase tracking-widest transition-all hover:scale-105"
            >
              {cat.label}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group glass-card rounded-[3rem] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-500 border-none bg-white dark:bg-slate-900 shadow-xl">
              <div className="relative aspect-video overflow-hidden">
                <Image 
                  src={project.thumbnail} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  {project.category === 'video' && <Play className="text-white h-12 w-12 fill-white" />}
                </div>
                <div className="absolute top-6 left-6">
                  <Badge className="bg-primary/90 text-white border-none px-4 py-1.5 rounded-full font-black uppercase tracking-widest text-[10px]">
                    {project.category}
                  </Badge>
                </div>
              </div>
              
              <div className="p-10 space-y-6 flex-1 flex flex-col">
                <div className="space-y-4">
                  <h3 className="text-2xl font-black tracking-tight leading-tight">{project.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed italic">
                    "{project.description}"
                  </p>
                </div>

                {project.category === 'video' && project.role && (
                  <div className="space-y-3 pt-2 border-t border-border">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">Role: {project.role}</p>
                    {project.supportBy && (
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        Support by: {project.supportBy.join(', ')}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map(tech => (
                    <Badge key={tech} variant="secondary" className="bg-muted text-muted-foreground border-none font-bold text-[10px] rounded-lg">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="pt-6 border-t border-border mt-auto flex justify-between items-center">
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest text-primary hover:gap-3 transition-all"
                    >
                      {project.link.includes('instagram.com') ? <Instagram className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                      {t.projects.cta_view}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
