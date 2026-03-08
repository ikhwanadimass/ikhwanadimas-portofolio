
"use client"

import React from 'react';
import { BLOGS } from '@/data/portfolio';
import Image from 'next/image';
import { Calendar, Tag, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export function BlogListing() {
  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">Wawasan & <span className="text-gradient">Cerita</span></h2>
            <p className="text-muted-foreground max-w-xl">
              Berbagi pemikiran tentang teknologi, desain, dan perjalanan karir saya di industri kreatif digital.
            </p>
          </div>
          <Link href="/blog" className="text-primary font-bold flex items-center hover:underline group">
            Lihat Semua Artikel <ArrowUpRight className="ml-1 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BLOGS.map((blog) => (
            <Link href={`/blog/${blog.slug}`} key={blog.slug} className="group glass-card rounded-[2rem] overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 border-none bg-muted/20">
              <div className="relative h-56 overflow-hidden">
                <Image src={blog.image} alt={blog.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary/90 hover:bg-primary border-none text-white backdrop-blur-md">
                    {blog.tags[0]}
                  </Badge>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-wider">
                  <Calendar className="h-3 w-3" />
                  <span>{blog.date}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {blog.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {blog.tags.slice(1).map(tag => (
                    <div key={tag} className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Tag className="h-3 w-3" />
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
