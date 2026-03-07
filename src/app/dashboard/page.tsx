"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Search, Bell, Plus, Share2, Info, BarChart, List, Beaker, ClipboardList, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PipelineDashboard() {
  const candidates = [
    { id: "ONC-402", name: "ONC-402 (Solid Tumors)", area: "Oncology", type: "Small Molecule", discovery: 100, preclinical: 100, phase1: 100, phase2: 50, phase3: 0, color: "bg-blue-500" },
    { id: "IMM-105", name: "IMM-105 (Psoriasis)", area: "Immunology", type: "Monoclonal Antibody", discovery: 100, preclinical: 100, phase1: 100, phase2: 100, phase3: 75, color: "bg-teal-500" },
    { id: "RD-77", name: "RD-77 (Muscular Dystrophy)", area: "Rare Diseases", type: "Gene Therapy", discovery: 100, preclinical: 100, phase1: 66, phase2: 0, phase3: 0, color: "bg-purple-500" },
    { id: "ONC-551", name: "ONC-551 (Leukemia)", area: "Oncology", type: "CAR-T", discovery: 100, preclinical: 100, phase1: 100, phase2: 100, phase3: 25, color: "bg-blue-500" },
    { id: "NEU-31", name: "NEU-31 (Alzheimer's)", area: "Neurology", type: "mRNA", discovery: 100, preclinical: 33, phase1: 0, phase2: 0, phase3: 0, color: "bg-orange-400" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display">
      <Navbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-6 lg:px-12 py-32">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <nav className="flex text-sm text-slate-500 mb-2">
              <span>Research</span>
              <span className="mx-2">/</span>
              <span className="text-primary font-medium">Drug Pipeline</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">Therapeutic Pipeline</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">Visualizing the roadmap of our novel in-vivo therapeutic candidates across critical developmental phases.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Plus className="w-5 h-5" />
              <span>New Candidate</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
              <Share2 className="w-5 h-5" />
              <span>Export Data</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Therapeutic Area</span>
            <select className="w-full rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:ring-primary p-2.5">
              <option>All Therapeutic Areas</option>
              <option>Oncology</option>
              <option>Immunology</option>
              <option>Rare Diseases</option>
              <option>Neurology</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Modality</span>
            <select className="w-full rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:ring-primary p-2.5">
              <option>All Modalities</option>
              <option>Small Molecule</option>
              <option>Biologics</option>
              <option>Gene Therapy</option>
              <option>mRNA</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Risk Level</span>
            <div className="flex h-10 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              <button className="flex-1 rounded-lg bg-white dark:bg-slate-900 text-xs font-bold shadow-sm">All</button>
              <button className="flex-1 rounded-lg text-xs font-bold text-slate-500">Low</button>
              <button className="flex-1 rounded-lg text-xs font-bold text-slate-500">Med</button>
              <button className="flex-1 rounded-lg text-xs font-bold text-slate-500">High</button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Display Mode</span>
            <div className="flex h-10 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              <button className="flex-1 rounded-lg bg-white dark:bg-slate-900 text-primary shadow-sm flex items-center justify-center">
                <BarChart className="w-4 h-4" />
              </button>
              <button className="flex-1 text-slate-500 flex items-center justify-center">
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Pipeline Table */}
        <div className="w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="p-6 font-bold text-slate-900 dark:text-white w-72">Drug Candidate</th>
                  <th className="p-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500 border-x border-slate-200/50 dark:border-slate-700/50">Discovery</th>
                  <th className="p-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500 border-r border-slate-200/50 dark:border-slate-700/50">Pre-Clinical</th>
                  <th className="p-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500 border-r border-slate-200/50 dark:border-slate-700/50">Phase I</th>
                  <th className="p-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500 border-r border-slate-200/50 dark:border-slate-700/50">Phase II</th>
                  <th className="p-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500">Phase III</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {candidates.map((c) => (
                  <tr key={c.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="p-6">
                      <div className="flex items-start gap-3">
                        <div className={cn("size-2 mt-2 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]", c.color)}></div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{c.name}</div>
                          <div className="text-xs text-slate-500 font-medium">{c.type} • {c.area}</div>
                        </div>
                      </div>
                    </td>
                    {[c.discovery, c.preclinical, c.phase1, c.phase2, c.phase3].map((val, i) => (
                      <td key={i} className="p-4 border-r last:border-r-0 border-slate-100/50 dark:border-slate-800/50">
                        <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${val}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className={cn("h-full rounded-full opacity-100", c.color, val < 100 && "opacity-50")}
                          ></motion.div>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Expanded Detail (Simulated) */}
          <div className="bg-slate-50 dark:bg-slate-800/40 p-8 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary" />
                  <h4 className="text-lg font-bold">Selected Program: ONC-402 Detail</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  ONC-402 is a first-in-class small molecule inhibitor targeting the PD-L1 pathway within the tumor microenvironment. Current Phase II trials are focused on efficacy in refractory metastatic melanoma patients.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <div className="text-xs text-slate-500 uppercase font-bold mb-1">Estimated FDA Submission</div>
                    <div className="text-lg font-bold">Q3 2026</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <div className="text-xs text-slate-500 uppercase font-bold mb-1">Current Milestone</div>
                    <div className="text-lg font-bold">Patient Enrollment (84%)</div>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/3 flex flex-col gap-3">
                <h4 className="text-sm font-bold uppercase text-slate-500">Resource Allocation</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Laboratory R&D</span>
                      <span className="font-bold">75%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Clinical Operations</span>
                      <span className="font-bold">40%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                </div>
                <button className="mt-4 w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-lg text-sm">View Detailed Program Report</button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="size-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Beaker className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">14</div>
              <div className="text-sm text-slate-500">Active Discovery Programs</div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="size-12 rounded-xl bg-teal-500/10 text-teal-500 flex items-center justify-center">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">8</div>
              <div className="text-sm text-slate-500">Active Clinical Trials</div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <BadgeCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">2</div>
              <div className="text-sm text-slate-500">Upcoming FDA Submissions</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
