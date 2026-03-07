"use client";

import { motion } from "framer-motion";

export const Pipeline = () => {
  const programs = [
    { id: "MB-101 (CNS Shuttle)", tissue: "BRAIN / BBB", color: "blue", stage: "65%", stages: ["DISCOVERY", "OPTIMIZATION", "PRE-CLINICAL", "PHASE I"], activeStage: "PRE-CLINICAL" },
    { id: "MB-204 (Muscle/Cardiac)", tissue: "CARDIAC", color: "pink", stage: "35%", stages: ["DISCOVERY", "OPTIMIZATION", "PRE-CLINICAL", "PHASE I"], activeStage: "OPTIMIZATION" }
  ];

  return (
    <section className="py-32 bg-slate-50 dark:bg-slate-900/50" id="pipeline">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-accent font-mono tracking-widest text-sm uppercase">The Pipeline</span>
            <h2 className="text-4xl font-display font-bold mt-4">Candidate Portfolio</h2>
          </motion.div>
          <button className="text-accent font-bold flex items-center space-x-2 group">
            <span className="uppercase tracking-widest text-sm">Explore all programs</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>

        <div className="space-y-4">
          {programs.map((program) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-card-dark p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm grid md:grid-cols-4 gap-6 items-center hover:shadow-md transition-shadow"
            >
              <div className="col-span-1">
                <div className="text-xs font-mono text-slate-400 mb-1">PROGRAM</div>
                <div className="font-bold">{program.id}</div>
              </div>
              <div className="col-span-1">
                <div className="text-xs font-mono text-slate-400 mb-1">TARGET TISSUE</div>
                <div className={`px-3 py-1 bg-${program.color}-100 dark:bg-${program.color}-900/30 text-${program.color}-600 dark:text-${program.color}-300 text-xs font-bold rounded-full inline-block`}>
                  {program.tissue}
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-xs font-mono text-slate-400 mb-1">STAGE</div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: program.stage }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-accent h-full rounded-full shadow-[0_0_10px_rgba(0,207,213,0.5)]"
                  ></motion.div>
                </div>
                <div className="flex justify-between text-[10px] mt-2 text-slate-400 font-mono">
                  {program.stages.map((stage) => (
                    <span key={stage} className={program.activeStage === stage ? "text-accent font-bold" : ""}>
                      {stage}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
