import React from 'react';
import { motion } from 'framer-motion';
import { translations, personalInfo } from '../data/portfolioData';
import { useAppContext } from '../context/AppContext';
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react';

const Hero: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <section className="section-padding flex items-center min-h-[90vh] bg-white dark:bg-gray-950 overflow-hidden pt-32">
      <div className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-3 mb-8 px-4 py-2 bg-primary-50 dark:bg-primary-900/15 rounded-full border border-primary-100 dark:border-primary-900/30"
            >
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                {t.personal.title}
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-black mb-8 dark:text-white leading-[0.9] tracking-tighter max-w-[550px]">
              Vimala <span className="text-gradient">K V</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-[550px] leading-relaxed font-medium">
              {t.personal.summary}
            </p>

            <div className="flex flex-wrap gap-6 items-center">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-primary-600 text-white rounded-2xl font-black text-lg transition-all shadow-xl shadow-primary-600/20 uppercase tracking-widest"
              >
                {t.hero.cta1}
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white rounded-2xl font-black text-lg transition-all border dark:border-gray-800 uppercase tracking-widest shadow-sm"
              >
                {t.hero.cta3}
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-[450px] h-[450px] mx-auto">
              <div className="absolute inset-0 bg-primary-500 rounded-[60px] rotate-6 opacity-10 animate-pulse" />
              <div className="absolute inset-0 border-2 border-gray-100 dark:border-gray-800 rounded-[60px] -rotate-3" />
              <img
                src={personalInfo.profileImage}
                alt="Vimala"
                className="w-full h-full object-cover rounded-[60px] shadow-2xl relative z-10 animate-float"
              />
            </div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 p-6 premium-card bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl z-20"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-black text-xl">9.8</div>
                <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">GPA Performance</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
