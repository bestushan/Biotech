"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Beaker, BookOpen, Users, Globe, Share2, Search, FileText, Link as LinkIcon, ArrowRight } from "lucide-react";

export default function ResearchPage() {
  const leaders = [
    { name: "Dr. Sarah Chen", role: "Chief Executive Officer", area: "Protein Engineering", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAnsaiNRP9AZ3951kFs3XBxoHTCBXCejiYhSNvxHfLXkhycDdpXufyCrbHxadvRzBPop_Y1SVJmTHlxgKYm5SZ7s4Psx060QbdlOx9O_ue8Lcce9GiFEv_sAjkiJ5vQ3GHegh4a7qfBNk4UKfDzIMwdCRViv5wbE7dq9b2EdkaC6wOh1wUzYzsBePfwlYB_l2B34OzkXze_sR7jfEOhET-0jEg7qSq4Hfbki7BWM5-nE8J0dUO_bK6NWzErXYdoajdKVWsDDXPpOAG" },
    { name: "Dr. Marcus Thorne", role: "Chief Scientific Officer", area: "In-vivo Screening", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYBkpz8lp-23Or-PYxZMWnZDzyWMIrr6QkfRaQnkGjmmcOqy3Zg5wHdOxy5ZKq1hbse5wDd6wMwFur-IXA4xjCE_nQL7ZfbJRgksRZfv1ihS-QQ0bkA6e6_HPbdDGkPF6X-csRq6U9UT27WQ5FjmayWN_yUWaZcdTwpBtOdsXehhtWwdkGMUqAhRrC7xnRVc6xnipJv1sQWREQxmQX4vaWTbxxsBGnUl4zaJxwW6fTaLPXqPyiTKC7S1UiMf5BtPaZf6V6f_J6VT-8" },
    { name: "Dr. Elena Rodriguez", role: "Head of R&D", area: "Molecular Pharmacology", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHqqWCkqKY8B16wYUuXHM3cvBr1dgoEUvJo69sOP7SCdrRFwjCwZUkJB0vZVoQCHrOSl0cd44YV5UgXWGc7m-8VK2WRxO8U0GGiRlqBopadVigd5r1-wBgkuRMzM2OoLCAiaZ0_jOTzmI1H5R4aa1qsfCCevsSyfyUBY498Wgy-N8PG9VuVRbH8Bh5GOITHSTMNXpbc7ckA5BOdhPuQmRGksMWA2uXtgL8DkodG6nG6Eswn1sv2W9bEnqxwMgsrIe0cgmsfEVy98c0" },
  ];

  const publications = [
    { title: "Advanced In-Vivo Targeting of Synthetic Protein Architectures", journal: "Nature Communications", date: "May 2024", authors: "Chen S., Thorne M., et al." },
    { title: "High-Throughput Screening in Humanized Mouse Models", journal: "Science Translational Medicine", date: "Feb 2024", authors: "Rodriguez E., Miller J., Thorne M." },
    { title: "Metabolic Plasticity in Drug-Resistant Pathologies", journal: "Cell Metabolism", date: "Nov 2023", authors: "Park H., Chen S., et al." },
  ];

  return (
    <main className="min-h-screen bg-background-light dark:bg-background-dark font-display">
      <Navbar />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-20 py-32">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="max-w-3xl">
            <h2 className="text-5xl font-extrabold tracking-tight mb-6">Our Research Team</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              Meet the multidisciplinary group of scientists, engineers, and clinical experts dedicated to revolutionizing drug discovery through advanced in-vivo methodologies and precision engineering.
            </p>
          </div>
        </section>

        {/* Leadership Grid */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-bold">Scientific Leadership</h3>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800 ml-8"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:shadow-primary/5 transition-all"
              >
                <div className="aspect-square rounded-lg mb-6 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={leader.img} alt={leader.name} />
                </div>
                <h4 className="text-xl font-bold mb-1">{leader.name}</h4>
                <p className="text-primary font-medium text-sm mb-4">{leader.role}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">{leader.area}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Expertise Map */}
        <section className="mb-24">
          <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl p-12 relative overflow-hidden text-white">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,#1152d4_0%,transparent_70%)]"></div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-bold mb-6">Expertise Map</h3>
                <p className="text-slate-400 mb-8 leading-relaxed font-sans">
                  Our core competencies span across multiple scientific domains. This interconnected node map represents our team's collective specialized knowledge.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="text-sm font-medium">Pharmacokinetics</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                    <span className="text-sm font-medium">Genomics</span>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 w-full flex justify-center">
                <div className="relative w-full aspect-square max-w-[400px] flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="w-24 h-24 rounded-full bg-primary/40 blur-3xl absolute"
                  ></motion.div>
                  <span className="text-3xl font-bold relative">IN-VIVO</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Publications */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-bold">Latest Publications</h3>
          </div>
          <div className="space-y-4">
            {publications.map((pub, i) => (
              <div key={i} className="group bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/10 rounded uppercase tracking-widest">{pub.journal}</span>
                      <span className="text-xs text-slate-400 font-medium">{pub.date}</span>
                    </div>
                    <h4 className="text-lg font-bold group-hover:text-primary transition-colors mb-2">{pub.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic font-sans">{pub.authors}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                      <FileText className="w-4 h-4" /> PDF
                    </button>
                    <button className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                      <LinkIcon className="w-4 h-4" /> DOI
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Philosophy */}
        <section className="mb-24 relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-slate-900">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#1152d4 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
          </div>
          <div className="relative z-10 p-12 lg:p-20 text-white max-w-4xl">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Philosophy</span>
            <h3 className="text-4xl font-bold mb-8">Bridging the Gap Between Bench and Bedside</h3>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-sans">
              <p>
                We believe that traditional in-vitro models often fail to capture the complex physiological interactions that determine drug efficacy.
              </p>
            </div>
          </div>
        </section>

        {/* Join Team */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-2">Shape the Future of BioTech</h3>
            <p className="text-slate-600 dark:text-slate-400 font-sans">We're looking for passionate scientists and engineers to join our mission.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 border border-slate-200 dark:border-slate-800 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">View Careers</button>
            <button className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-all">Apply Now</button>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
