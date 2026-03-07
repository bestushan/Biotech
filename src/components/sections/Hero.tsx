"use client";

import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-60 hero-gradient mesh-bg flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] text-primary dark:text-white">
            Tissue-targeted medicines, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">designed in vivo</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed font-sans">
            Manifold Bio has built the first high-throughput in vivo (HTV) discovery engine—combining massively multiplexed in vivo screening and AI-powered design to create targeted biologics.
          </p>
          <div className="flex space-x-4">
            <button className="bg-primary dark:bg-accent text-white dark:text-primary px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl hover:shadow-accent/20 transition-all uppercase">
              Learn More
            </button>
            <button className="border border-slate-300 dark:border-slate-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all uppercase">
              View Pipeline
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-lg">
            <img
              alt="Scientific visualization silhouette"
              className="rounded-3xl opacity-80 mix-blend-multiply dark:mix-blend-lighten"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWKGmykDDAqObTU_pTcprK5Ddg7Z5171CIrBg1h9IBcEWNWVwqbShbo6OPl3tjmpnZrmmhYH3LOl0CSmQhFu68kcprTU4N-2BCPXZgLKSNxRBEf2Sm_BnsWR6g1ttAN_YfYlDFZQpEbmHDY0knNT3m-0Q6mYtfL64i6wYueelZJaLRv3z-rzu602E0enoSO_t835QPO7mh6BoLIqiFmuorB_H-AAqc8xdOZgA0oJEMWHuwQJ5DTT0-qH6A-DOgslh5ZSO7pwqHxxEh"
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 bg-white dark:bg-card-dark p-6 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-center space-x-3">
                <span className="material-symbols-outlined text-accent text-3xl">biotech</span>
                <div className="text-xs font-mono">
                  <div className="text-slate-400 uppercase">HTV Screening</div>
                  <div className="font-bold">4.2M Samples/Run</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-96 bg-primary dark:bg-slate-950 wave-bottom"></div>
    </section>
  );
};
