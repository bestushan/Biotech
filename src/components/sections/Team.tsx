"use client";

import { motion } from "framer-motion";

export const Team = () => {
  const members = [
    { name: "Steve Holtzman", role: "Executive Chairman", desc: "Former President & CEO of Decibel Therapeutics, Biogen CMO." },
    { name: "Gleb Kuznetsov, PhD", role: "Co-founder & CEO", desc: "Pioneer in multiplexed protein library design and in vivo screening." },
    { name: "Pierce Ogden, PhD", role: "Co-founder & CTO", desc: "Lead architect of the mCodes platform and generative design engine." },
    { name: "Joey Bell", role: "Playground Global", desc: "Venture partner focused on deep tech and transformative biotech platforms." }
  ];

  return (
    <section className="py-32" id="team">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-display font-bold mb-16"
        >
          Board & Leadership
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="font-bold text-xl mb-1 group-hover:text-accent transition-colors">{member.name}</div>
              <div className="text-slate-500 text-sm mb-4">{member.role}</div>
              <p className="text-slate-400 text-sm leading-relaxed">{member.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
