"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Lightbulb, Users, Target, Search, Beaker, Code, Settings, ChevronDown, Check, School, Heart, Clock } from "lucide-react";
import Link from "next/link";

export default function CareersPage() {
  const values = [
    { icon: <Lightbulb />, title: "Innovation-driven", desc: "We push the boundaries of what's possible, embracing scientific risk to achieve groundbreaking results." },
    { icon: <Users />, title: "Collaborative Spirit", desc: "Excellence is a team sport. We foster an environment where diverse perspectives converge." },
    { icon: <Target />, title: "Mission-focused", desc: "Every experiment and line of code is dedicated to one goal: improving and saving lives." },
  ];

  const jobs = [
    { title: "Senior In-Vivo Pharmacologist", dept: "R&D", loc: "Boston, MA", icon: <Beaker className="w-4 h-4" />, deptCode: "RD" },
    { title: "Bioinformatics Software Engineer", dept: "Software Engineering", loc: "Remote", icon: <Code className="w-4 h-4" />, deptCode: "SE" },
    { title: "Lab Operations Manager", dept: "Operations", loc: "San Francisco, CA", icon: <Settings className="w-4 h-4" />, deptCode: "OP" },
    { title: "Associate Scientist, Assay Dev", dept: "R&D", loc: "Boston, MA", icon: <Beaker className="w-4 h-4" />, deptCode: "RD" },
  ];

  return (
    <main className="min-h-screen bg-background-light dark:bg-background-dark font-display">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 to-transparent z-10"></div>
          <img
            alt="Lab Research"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC82AJhjNZk53Ad6T2u4KlwB9KaP8_qBj-l7Kl11ZAu4uvygoZHQjn2wStkCTxaS0mnTpY3PmBCdVItCJGGFVWslFszOGFYmegjvUjLs_Wno2W1w6bo_6CL2qugiNGivsr0NHhRVbhZAXaS-N2qMiSnp9drVFytvmQy1qvCjGmDRpNRGiu0gDanrj8gjt8kZlHgBqvejFqRzkKdMKbtEok5sRo5zTHMZwMCSknCi-a5FsRcIeylDBN2GN3aDxErrZBuNtV9m0JjuUKC"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Join the future of <span className="text-primary">in-vivo</span> drug discovery.
            </h1>
            <p className="text-lg text-slate-200 mb-8 max-w-lg font-sans">
              We are pioneers at the intersection of biology and engineering, dedicated to developing transformative therapies for patients worldwide.
            </p>
            <div className="flex gap-4">
              <Link href="#jobs" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                View Openings
              </Link>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
                Our Culture
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Driven by Purpose</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-sans">Our core values define who we are and how we work together to solve some of the most complex biological challenges.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-white dark:bg-slate-800/50 p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{v.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Jobs */}
      <section className="py-24 bg-primary/5" id="jobs">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
              <p className="text-slate-600 dark:text-slate-400 font-sans">Join our world-class team across various departments.</p>
            </div>
            <div className="flex flex-wrap gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-primary/10 rounded-lg focus:ring-2 focus:ring-primary outline-none" placeholder="Search roles..." type="text" />
              </div>
              <select className="bg-white dark:bg-slate-900 border border-primary/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none text-sm font-medium">
                <option>All Departments</option>
                <option>R&D</option>
                <option>Operations</option>
                <option>Software Engineering</option>
              </select>
            </div>
          </div>
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <div key={i} className="group bg-white dark:bg-slate-800 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between border border-primary/5 hover:border-primary/30 transition-all shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center gap-6 mb-4 md:mb-0">
                  <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">{job.deptCode}</div>
                  <div>
                    <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{job.title}</h4>
                    <div className="flex gap-4 mt-1 text-sm text-slate-500 font-sans">
                      <span className="flex items-center gap-1">{job.icon} {job.dept}</span>
                      <span className="flex items-center gap-1"><Target className="w-3 h-3" /> {job.loc}</span>
                    </div>
                  </div>
                </div>
                <Link href="/apply" className="w-full md:w-auto bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center">
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Built for your <span className="text-primary">well-being</span> and growth.</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed text-lg font-sans">
              We believe in taking care of our team. Our comprehensive benefits package is designed to support your life, health, and career development.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <Benefit icon={<Check className="text-primary w-5 h-5" />} title="Competitive Equity" desc="Shared ownership in our success." />
              <Benefit icon={<Heart className="text-primary w-5 h-5" />} title="Health & Wellness" desc="Premium medical plans." />
              <Benefit icon={<School className="text-primary w-5 h-5" />} title="Professional Development" desc="Annual budget for courses." />
              <Benefit icon={<Clock className="text-primary w-5 h-5" />} title="Flexible Work" desc="Hybrid and remote-friendly." />
            </div>
          </div>
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="bg-primary aspect-square rounded-3xl flex items-center justify-center p-8 text-white">
                <Heart className="w-16 h-16" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-primary/20 aspect-square rounded-3xl flex items-center justify-center p-8 text-primary">
                <Target className="w-16 h-16" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Benefit({ icon, title, desc }: any) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">{icon}</div>
      <div>
        <h4 className="font-bold">{title}</h4>
        <p className="text-sm text-slate-500 font-sans">{desc}</p>
      </div>
    </div>
  );
}
