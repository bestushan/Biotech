"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Challenge } from "@/components/sections/Challenge";
import { Platform } from "@/components/sections/Platform";
import { Opportunity } from "@/components/sections/Opportunity";
import { Pipeline } from "@/components/sections/Pipeline";
import { Team } from "@/components/sections/Team";


export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Challenge />
      <Platform />
      <Opportunity />
      <Pipeline />
      <Team />
      <Footer />

      {/* Dark mode toggle */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          className="w-12 h-12 bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-800 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          onClick={() => document.documentElement.classList.toggle('dark')}
        >
          <span className="material-symbols-outlined text-slate-600 dark:text-accent">dark_mode</span>
        </button>
      </div>
    </main>
  );
}
