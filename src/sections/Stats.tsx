import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/portfolioData';
import { useAppContext } from '../context/AppContext';

const Stats: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container-max px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {t.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="premium-card p-10 flex flex-col items-center justify-center text-center group"
            >
              <div className="text-4xl md:text-5xl font-black dark:text-white mb-3 group-hover:text-primary-600 transition-colors">
                {stat.value}
              </div>
              <div className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
