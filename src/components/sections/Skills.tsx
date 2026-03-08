
"use client"

import React, { useState } from 'react';
import { SKILLS } from '@/data/portfolio';
import { Code2, Palette, Sparkles, Monitor, Figma, Layout, FileJson, Coffee, Braces, Binary, Database, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Skills() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'frontend' | 'design' | 'tools' | 'software'>('frontend');
  
  const categories = [
    { id: 'frontend', name: t.skills.categories.developer, icon: <Code2 /> },
    { id: 'design', name: t.skills.categories.design, icon: <Palette /> },
    { id: 'tools', name: t.skills.categories.expertise, icon: <Sparkles /> },
    { id: 'software', name: t.skills.categories.software, icon: <Monitor /> },
  ];

  const getIcon = (name: string) => {
    switch(name.toLowerCase()) {
      case 'html': return <Layout className="h-6 w-6" />;
      case 'css': return <Layout className="h-6 w-6" />;
      case 'javascript': return <FileJson className="h-6 w-6" />;
      case 'java': return <Coffee className="h-6 w-6" />;
      case 'c++': return <Binary className="h-6 w-6" />;
      case 'python': return <Braces className="h-6 w-6" />;
      case 'firebase': return <Database className="h-6 w-6" />;
      case 'vercel': return <Globe className="h-6 w-6" />;
      case 'figma': return <Figma className="h-6 w-6" />;
      default: return <Sparkles className="h-6 w-6" />;
    }
  };

  return (
    <section id="skills" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6 mb-24">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">
            {t.skills.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto font-medium">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Category Navigation */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat.id as any)}
                className={cn(
                  "h-14 px-8 rounded-2xl font-black text-sm md:text-lg transition-all",
                  activeCategory === cat.id ? "shadow-xl shadow-primary/20 scale-105" : "glass"
                )}
              >
                <span className="mr-3">{cat.icon}</span>
                {cat.name}
              </Button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {SKILLS.filter(s => s.category === activeCategory).map((skill) => (
              <div 
                key={skill.name} 
                className="glass p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center gap-4 hover:bg-primary/5 transition-all group"
              >
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  {getIcon(skill.name)}
                </div>
                <p className="font-black uppercase tracking-widest text-xs md:text-sm">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
