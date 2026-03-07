"use client";

import { motion } from "framer-motion";

export const Opportunity = () => {
  const cards = [
    { icon: "psychiatry", title: "CNS & Brain", text: "Overcoming the blood-brain barrier with specific shuttle technology." },
    { icon: "cardiology", title: "Cardiology", text: "Direct targeting of cardiac tissue to reduce systemic side effects." },
    { icon: "oncology", title: "Oncology", text: "Precision delivery of payloads to tumor microenvironments." },
    { icon: "vital_signs", title: "Metabolic", text: "Targeted hepatocyte delivery for genetic and metabolic disorders." }
  ];

  return (
    <section className="py-32 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark" id="opportunity">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-accent font-mono tracking-widest text-sm uppercase">The Opportunity</span>
          <h2 className="text-4xl lg:text-5xl font-display font-bold mt-6 mb-8 max-w-2xl">Targeted medicines spanning tissues and modalities</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="space-y-12">
            {cards.slice(0, 2).map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                  <span className="material-symbols-outlined text-accent group-hover:text-primary transition-colors">{card.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">{card.title}</h4>
                  <p className="text-slate-500 text-sm">{card.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative py-20 flex justify-center"
          >
            <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl"></div>
            <img
              alt="Anatomical visualization"
              className="relative z-10 w-full max-w-md mix-blend-multiply dark:mix-blend-overlay"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSQqedVdMzxGBuU0_ziP7svBZks1bfMnCOLTIBoLQGCh98XUcpvAzoYxjYTqK0OzzzW6YA-hQAtSTKoYm0argWpm2tVLwAuE5oE37tWqnjFslCU6A87U6IpRmDxeqWTX8FVDHvtQLeh3dvzi4-JeVJH8BxwG7cOj3jlyCGxP2a7Du7akrO8nCe1PwnQpAqP1CKQDhiW9Vy7LTPc7Ptr7ZstpoiGIBnYL3gEQzyQDvvfJ6oF7h36fbcnI33FW_BhOD70vcBf2IwbCCc"
            />
          </motion.div>

          <div className="space-y-12">
            {cards.slice(2, 4).map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                  <span className="material-symbols-outlined text-accent group-hover:text-primary transition-colors">{card.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">{card.title}</h4>
                  <p className="text-slate-500 text-sm">{card.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
