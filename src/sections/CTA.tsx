import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../data/portfolioData';
import { useAppContext } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <section className="py-32 bg-primary-600 dark:bg-primary-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      <div className="container-max px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[700px] mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter uppercase">
            {t.cta.headline}
          </h2>
          <p className="text-xl text-primary-100 mb-12 leading-relaxed font-medium">
            {t.cta.sub}
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-white text-primary-600 rounded-2xl font-black text-lg transition-all shadow-2xl flex items-center space-x-3 uppercase tracking-widest"
            >
              <span>{t.cta.button}</span>
              <ArrowRight size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
