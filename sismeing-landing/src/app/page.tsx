'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Evolution } from '@/components/Evolution';
import { Solution } from '@/components/Solution';
import { Features } from '@/components/Features';
import { Experience } from '@/components/Experience';
import { Benefits } from '@/components/Benefits';
import { Implementation } from '@/components/Implementation';
import { Investment } from '@/components/Investment';
import { Conditions } from '@/components/Conditions';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <Evolution />
        <Solution />
        <Features />
        <Experience />
        <Benefits />
        <Implementation />
        <Investment />
        <Conditions />
        <Contact />
      </main>
      <Footer />
    </>
  );
}