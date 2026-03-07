"use client";

import { motion } from "framer-motion";

export const Platform = () => {
  const steps = [
    { id: "01", icon: "auto_awesome", title: "DESIGN", text: "Generative AI models leverage unique in vivo datasets to architect highly specific tissue-targeting protein sequences." },
    { id: "02", icon: "layers", title: "BUILD", text: "Massively parallel synthesis of protein libraries, each integrated with our proprietary molecular barcodes (mCodes)." },
    { id: "03", icon: "track_changes", title: "TRACK", text: "High-throughput in vivo (HTV) screening allows us to measure the performance of millions of candidates within a single organism.", active: true },
    { id: "04", icon: "psychology", title: "LEARN", text: "Deep learning models process the resulting tissue-distribution maps, refining our predictive capabilities for the next cycle." }
  ];

  return (
    <section className="py-32 bg-background-dark text-white overflow-hidden" id="platform">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-3/5 relative min-h-[600px] flex items-center justify-center">
            <div className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute w-[300px] h-[300px] bg-accent/5 rounded-full blur-[80px]"></div>

            <motion.div
              initial={{ rotate: -5, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-xl aspect-square molecule-glow transform hover:scale-105 transition-transform duration-700 cursor-crosshair"
            >
              <svg className="w-full h-full drop-shadow-[0_0_15px_rgba(0,207,213,0.4)]" fill="none" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
                <g className="text-accent" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5">
                  <line x1="400" x2="250" y1="200" y2="350"></line>
                  <line x1="400" x2="550" y1="200" y2="350"></line>
                  <line x1="250" x2="300" y1="350" y2="550"></line>
                  <line x1="550" x2="500" y1="350" y2="550"></line>
                  <line x1="300" x2="500" y1="550" y2="550"></line>
                  <line x1="400" x2="400" y1="200" y2="400"></line>
                  <line x1="400" x2="250" y1="400" y2="350"></line>
                  <line x1="400" x2="550" y1="400" y2="350"></line>
                  <line x1="400" x2="300" y1="400" y2="550"></line>
                  <line x1="400" x2="500" y1="400" y2="550"></line>
                  <line strokeDasharray="4 4" x1="250" x2="150" y1="350" y2="300"></line>
                  <line strokeDasharray="4 4" x1="550" x2="650" y1="350" y2="300"></line>
                </g>
                <circle className="molecule-node" cx="400" cy="200" r="14" fill="#00CFD5"></circle>
                <circle className="molecule-node" cx="250" cy="350" r="12" fill="#00CFD5"></circle>
                <circle className="molecule-node" cx="550" cy="350" r="12" fill="#00CFD5"></circle>
                <circle className="molecule-node" cx="300" cy="550" r="14" fill="#00CFD5"></circle>
                <circle className="molecule-node" cx="500" cy="550" r="14" fill="#00CFD5"></circle>
                <circle className="molecule-node shadow-lg" cx="400" cy="400" r="18" fill="#00CFD5"></circle>
                <circle cx="150" cy="300" fill="#fff" fillOpacity="0.8" r="6"></circle>
                <circle cx="650" cy="300" fill="#fff" fillOpacity="0.8" r="6"></circle>
                <circle cx="400" cy="650" fill="#00CFD5" r="8"></circle>
              </svg>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute top-1/4 left-1/4 bg-slate-900/80 backdrop-blur-md border border-accent/30 p-3 rounded-lg flex items-center space-x-3 group hover:border-accent transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-accent animate-ping"></div>
                <div className="text-[10px] font-mono">
                  <div className="text-accent uppercase tracking-tighter">Node ID: AF-29</div>
                  <div className="text-white font-bold">Binding Affinity: 0.82nM</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="w-full lg:w-2/5 space-y-12">
            <div>
              <span className="text-accent font-mono tracking-widest text-sm uppercase">Engine Architecture</span>
              <h2 className="text-4xl lg:text-5xl font-display font-bold mt-6 mb-6">The mDesign Engine</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                A proprietary closed-loop platform that brings the complexity of the living organism into the very first steps of molecular design.
              </p>
            </div>

            <div className="space-y-8">
              {steps.map((step) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: parseInt(step.id) * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-slate-900 border ${step.active ? 'border-accent' : 'border-slate-800'} flex items-center justify-center group-hover:border-accent transition-colors`}>
                    <span className={`material-symbols-outlined ${step.active ? 'text-accent' : 'text-slate-500'} group-hover:text-accent`}>{step.icon}</span>
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold mb-2 ${step.active ? 'text-accent' : ''}`}>{step.id}. {step.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
