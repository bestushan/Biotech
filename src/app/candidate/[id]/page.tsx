"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
  Search,
  Download,
  ChevronRight,
  Target,
  Timer,
  Droplets,
  BarChart2,
  Activity,
  Box,
  FileText,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  LayoutDashboard,
  FlaskConical,
  Archive,
  Settings,
  Grid
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function CandidateProfile() {
  const tissueData = [
    { label: "LIVER", value: 85, color: "bg-primary/80" },
    { label: "KIDNEY", value: 42, color: "bg-primary/60" },
    { label: "HEART", value: 12, color: "bg-primary/30" },
    { label: "LUNG", value: 28, color: "bg-primary/50" },
    { label: "BRAIN", value: 4, color: "bg-primary/10" },
    { label: "PLASMA", value: 94, color: "bg-primary/90" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight">BioTech Solutions</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Preclinical Discovery</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <SidebarLink icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <SidebarLink icon={<Activity size={18} />} label="Pipeline" />
          <SidebarLink icon={<FlaskConical size={18} />} label="Candidates" active />
          <SidebarLink icon={<Archive size={18} />} label="Archives" />
          <SidebarLink icon={<Settings size={18} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsk8KSyk1k3OXTkXebpFA0jIVWhSqxFwpT10xO9DVq5dRYAawwM5qUqd4Pa1CUrKqpx5J2J42M8zec9qlxNExcjVYMyI6_F_2PLlDW-aQu1HYIu4aP-4I3T0UjJD3joT2pMbzsBlATOJutsZYqQ0NBG1XPNhCw5_D2wq-OnWl01Ez0PiXBIyXod7eSSY-SUbFXuzSBa9thrZAdDcV6rkq_OpYdr6hCPwSUdbgE5AN1dgLd0N6W-Tw-htxh4OtOYaUcSSDYyp7LoGTe"
                alt="Dr. Sarah Chen"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">Dr. Sarah Chen</p>
              <p className="text-[10px] text-slate-500 truncate">Lead Investigator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400">Candidates</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-primary">MB-102 Profiling</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                className="pl-10 pr-4 py-1.5 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-xs focus:ring-2 focus:ring-primary w-64"
                placeholder="Search data points..."
                type="text"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-all">
              <Download className="w-4 h-4" />
              Export Full Report
            </button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
          {/* Hero Section */}
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-bold uppercase tracking-wider rounded">Pre-clinical Stage</span>
                <span className="px-2 py-0.5 bg-primary/10 text-primary dark:text-accent text-[10px] font-bold uppercase tracking-wider rounded">Oncology</span>
              </div>
              <h2 className="text-4xl font-bold tracking-tight">Candidate Profile: MB-102</h2>
              <p className="text-slate-500 mt-2 max-w-xl">Novel small-molecule inhibitor targeting the PRMT5-MTA complex in MTAP-deleted tumors. Currently optimized for oral bioavailability.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800">Compare Candidate</button>
              <button className="px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-lg text-sm font-medium">Edit Profile</button>
            </div>
          </section>

          {/* Summary Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              icon={<Target className="text-blue-600" />}
              label="Target Specificity"
              value="98.4"
              unit="%"
              trend="+2.1%"
              trendUp
              progress={98.4}
              bg="bg-blue-50 dark:bg-blue-900/20"
            />
            <StatCard
              icon={<Timer className="text-teal-600" />}
              label="In-Vivo Half-life"
              value="14.2"
              unit="hrs"
              trend="-0.5%"
              trendUp={false}
              subtext="Measured in Mus Musculus models"
              bg="bg-teal-50 dark:bg-teal-900/20"
            />
            <StatCard
              icon={<Droplets className="text-indigo-600" />}
              label="Bioavailability (F%)"
              value="65.0"
              unit="%"
              trend="+4.2%"
              trendUp
              progress={65}
              bg="bg-indigo-50 dark:bg-indigo-900/20"
            />
          </section>

          {/* Charts Row */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tissue Distribution */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold flex items-center gap-2 text-primary">
                  <BarChart2 className="w-5 h-5" />
                  Tissue Distribution Profile
                </h4>
                <div className="flex gap-2">
                  <button className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-primary"><Grid size={16} /></button>
                  <button className="p-1 rounded text-slate-400 hover:text-primary"><BarChart2 size={16} /></button>
                </div>
              </div>
              <div className="space-y-4">
                {tissueData.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="text-[10px] font-bold w-16 text-slate-500">{item.label}</span>
                    <div className="flex-1 h-4 bg-slate-100 dark:bg-slate-800 rounded-sm overflow-hidden flex">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1 }}
                        className={cn("h-full", item.color)}
                      ></motion.div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 w-8">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Plasma PK Analysis */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold flex items-center gap-2 text-teal-600">
                  <Activity className="w-5 h-5" />
                  Plasma PK Analysis
                </h4>
                <select className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 border-none rounded-md px-2 py-1">
                  <option>Dose: 10mg/kg</option>
                  <option>Dose: 30mg/kg</option>
                </select>
              </div>
              <div className="h-48 relative flex items-end justify-between px-2 pt-4">
                {/* Chart Axes */}
                <div className="absolute inset-0 flex flex-col justify-between border-l border-b border-slate-200 dark:border-slate-800 pb-1">
                  <div className="w-full border-t border-slate-100 dark:border-slate-800 border-dashed h-0"></div>
                  <div className="w-full border-t border-slate-100 dark:border-slate-800 border-dashed h-0"></div>
                  <div className="w-full border-t border-slate-100 dark:border-slate-800 border-dashed h-0"></div>
                </div>
                {/* SVG Line Chart Mockup */}
                <svg className="absolute inset-0 w-full h-full p-1 overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 200">
                  <path d="M0,200 Q20,20 100,50 T200,80 T300,140 T400,190" fill="none" stroke="#0d9488" strokeWidth="3"></path>
                  <circle cx="20" cy="180" fill="#0d9488" r="4"></circle>
                  <circle cx="100" cy="50" fill="#0d9488" r="4"></circle>
                  <circle cx="200" cy="80" fill="#0d9488" r="4"></circle>
                  <circle cx="300" cy="140" fill="#0d9488" r="4"></circle>
                </svg>
                <div className="absolute bottom-[-25px] left-0 w-full flex justify-between text-[10px] text-slate-400">
                  <span>0h</span><span>4h</span><span>8h</span><span>12h</span><span>24h</span>
                </div>
                <div className="absolute left-[-30px] h-full flex flex-col justify-between text-[10px] text-slate-400 py-1">
                  <span>100</span><span>50</span><span>0</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-8 text-center uppercase tracking-widest">Plasma Concentration (ng/mL) vs Time (h)</p>
            </div>
          </section>

          {/* Molecular Visualization and Study Summary */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900 rounded-xl overflow-hidden relative group min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-teal-500/20 mix-blend-overlay"></div>
              <div className="absolute top-4 left-4 z-10">
                <h4 className="text-white font-bold flex items-center gap-2">
                  <Box className="w-5 h-5 text-teal-400" />
                  Ligand-Receptor Interaction
                </h4>
              </div>
              <div className="w-full h-full flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-primary/40 rounded-full border-dashed"
                  ></motion.div>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 border border-teal-500/30 rounded-full"
                  ></motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <TrendingUp className="w-24 h-24 text-white/20" />
                  </div>
                  <div className="absolute top-1/4 right-1/4 w-12 h-12 bg-teal-500/40 rounded-full blur-xl animate-pulse"></div>
                  <div className="absolute bottom-1/3 left-1/3 w-16 h-16 bg-primary/40 rounded-full blur-2xl animate-pulse delay-700"></div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] text-white backdrop-blur">Rotate</button>
                  <button className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] text-white backdrop-blur">Surface Map</button>
                </div>
                <span className="text-[10px] text-white/50">Resolution: 1.8 Å</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
              <h4 className="font-bold mb-4 flex items-center gap-2 text-primary">
                <FileText className="w-5 h-5" />
                Study Objectives
              </h4>
              <div className="flex-1 space-y-4">
                <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Objective</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">Evaluation of MB-102 binding affinity and anti-proliferative activity across MTAP-deleted cell lines.</p>
                </div>
                <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Methodology</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">Surface Plasmon Resonance (SPR) and cell-based proliferation assays. High-throughput screening of 200+ cell lines.</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Key Findings</p>
                  <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-2 mt-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      IC50 of 2.4 nM against PRMT5.
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Selective for MTAP-null over wildtype.
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Favorable ADME profile in rodent.
                    </li>
                  </ul>
                </div>
              </div>
              <button className="w-full mt-6 py-2 border border-primary/20 text-primary hover:bg-primary/5 rounded-lg text-xs font-bold transition-all">View Full Protocol</button>
            </div>
          </section>

          {/* Data Table */}
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h4 className="font-bold text-sm">Off-Target Screening Data</h4>
              <span className="text-[10px] text-slate-400">Last updated: Oct 24, 2023</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase font-bold tracking-wider">
                    <th className="px-6 py-3">Assay Type</th>
                    <th className="px-6 py-3">Target Enzyme</th>
                    <th className="px-6 py-3">Inhibition (%)</th>
                    <th className="px-6 py-3">Confidence</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <TableRow type="Kinase Profile" target="EGFR (wt)" inhibition="1.2%" confidence="High (SD < 0.1)" status="Pass" />
                  <TableRow type="Kinase Profile" target="HER2" inhibition="0.8%" confidence="High (SD < 0.1)" status="Pass" />
                  <TableRow type="Safety Screen" target="hERG Channel" inhibition="5.4%" confidence="Medium (SD 0.4)" status="Pass" />
                  <TableRow type="Metabolic" target="CYP3A4" inhibition="14.1%" confidence="High (SD < 0.1)" status="Monitor" />
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 p-8 text-center text-slate-400 text-xs">
          © 2024 BioTech Solutions Preclinical Data Repository. All proprietary rights reserved. Internal Use Only.
        </footer>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer",
      active ? "bg-primary/10 text-primary font-semibold" : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
    )}>
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function StatCard({ icon, label, value, unit, trend, trendUp, progress, subtext, bg }: any) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", bg)}>
          {icon}
        </div>
        <span className={cn("text-xs font-bold flex items-center gap-1", trendUp ? "text-emerald-500" : "text-rose-500")}>
          {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {trend}
        </span>
      </div>
      <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{label}</p>
      <h3 className="text-3xl font-bold mt-1">
        {value}
        <span className="text-lg font-medium text-slate-400 ml-1">{unit}</span>
      </h3>
      {progress !== undefined ? (
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            className="bg-primary h-full rounded-full"
          ></motion.div>
        </div>
      ) : subtext ? (
        <p className="text-[10px] text-slate-400 mt-4 italic">{subtext}</p>
      ) : null}
    </div>
  );
}

function TableRow({ type, target, inhibition, confidence, status }: any) {
  return (
    <tr>
      <td className="px-6 py-4 font-medium">{type}</td>
      <td className="px-6 py-4">{target}</td>
      <td className="px-6 py-4">{inhibition}</td>
      <td className="px-6 py-4">{confidence}</td>
      <td className="px-6 py-4">
        <span className={cn(
          "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
          status === "Pass" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
        )}>
          {status}
        </span>
      </td>
    </tr>
  );
}
