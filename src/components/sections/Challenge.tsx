"use client";

import { motion } from "framer-motion";

export const Challenge = () => {
  return (
    <section className="bg-primary dark:bg-slate-950 py-32 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-mono tracking-widest text-sm uppercase">The Challenge</span>
          <h2 className="text-4xl lg:text-6xl font-display font-bold mt-6 mb-8">In vitro is not in vivo</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-6">
            Even the best AI models can only optimize for the context they are trained on. In vitro assays fail to recapitulate the complexity of living systems, missing key properties like PK and biodistribution.
          </p>
          <div className="grid grid-cols-2 gap-6 mt-12">
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-3xl font-bold text-accent mb-2">90%</div>
              <div className="text-sm text-slate-400">Clinical failure rate due to lack of efficacy in human systems</div>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-3xl font-bold text-accent mb-2">10x</div>
              <div className="text-sm text-slate-400">Faster optimization through our HTV platform</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-accent to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-card-dark border border-white/10 p-8 rounded-2xl">
            <div className="aspect-square flex items-center justify-center">
              <div className="space-y-4 w-full text-center">
                <span className="material-symbols-outlined text-accent text-6xl mb-4">analytics</span>
                <h4 className="text-xl font-bold">Multiplexed Data Output</h4>
                <div className="flex justify-between items-end h-32 space-x-1 mt-8">
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "25%" }} transition={{ duration: 1, delay: 0.1 }} className="flex-1 bg-slate-800 rounded-t-sm"></motion.div>
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "50%" }} transition={{ duration: 1, delay: 0.2 }} className="flex-1 bg-slate-800 rounded-t-sm"></motion.div>
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "80%" }} transition={{ duration: 1, delay: 0.3 }} className="flex-1 bg-accent/80 rounded-t-sm shadow-[0_0_15px_rgba(0,207,213,0.4)]"></motion.div>
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "40%" }} transition={{ duration: 1, delay: 0.4 }} className="flex-1 bg-slate-800 rounded-t-sm"></motion.div>
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "60%" }} transition={{ duration: 1, delay: 0.5 }} className="flex-1 bg-slate-800 rounded-t-sm"></motion.div>
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "100%" }} transition={{ duration: 1, delay: 0.6 }} className="flex-1 bg-accent rounded-t-sm shadow-[0_0_20px_rgba(0,207,213,0.6)]"></motion.div>
                  <motion.div initial={{ height: 0 }} whileInView={{ height: "50%" }} transition={{ duration: 1, delay: 0.7 }} className="flex-1 bg-slate-800 rounded-t-sm"></motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
