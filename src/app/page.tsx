
"use client"

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { EducationAndAwards } from '@/components/sections/Education';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/Footer';
import { Projects } from '@/components/sections/Projects';
import { FirebaseClientProvider } from '@/firebase';

export default function Home() {
  return (
    <FirebaseClientProvider>
      <main className="relative selection:bg-primary selection:text-white">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <EducationAndAwards />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </FirebaseClientProvider>
  );
}
