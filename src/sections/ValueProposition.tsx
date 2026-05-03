import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Zap, Layers, Code } from 'lucide-react';
import { translations } from '../data/portfolioData';
import { useAppContext } from '../context/AppContext';

const ValueProposition: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  const icons = [Globe, Zap, Layers, Code];

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900 border-y dark:border-gray-800">
      <div className="container-max px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-8 h-1 bg-primary-600 rounded-full" />
            <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t.valueProposition.tag}
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6 dark:text-white tracking-tighter leading-tight">
            {t.valueProposition.title1} <span className="text-gradient">{t.valueProposition.title2}</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs max-w-2xl mx-auto">
            {t.valueProposition.sub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.valueProposition.items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="premium-card p-10 flex flex-col min-h-[280px]"
              >
                <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl w-fit text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 shadow-sm">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-xl font-black mb-4 dark:text-white uppercase tracking-tighter">
                  {item.title}
                </h3>
                
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
