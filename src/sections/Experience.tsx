import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { translations } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-gray-950 border-y dark:border-gray-900">
      <div className="container-max px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-8 h-1 bg-primary-600 rounded-full" />
            <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              Journeys
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6 dark:text-white tracking-tighter leading-tight">
            Professional <span className="text-gradient">Growth</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs">Excellence across domains</p>
        </motion.div>

        <div className="space-y-12">
          {t.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="premium-card p-12 transition-all group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
                <div className="lg:w-1/3">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/10 rounded-2xl flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                      <Briefcase size={24} />
                    </div>
                    <h3 className="text-2xl font-black dark:text-white uppercase tracking-tighter">
                      {exp.company}
                    </h3>
                  </div>
                  <div className="space-y-3 pl-16 lg:pl-0 lg:ml-16">
                    <p className="text-primary-600 dark:text-primary-400 font-black uppercase tracking-widest text-[11px]">
                      {exp.role}
                    </p>
                    <div className="flex items-center space-x-2 text-gray-400 font-black uppercase tracking-widest text-[10px]">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/3 lg:pl-12 lg:border-l dark:border-gray-800">
                  <ul className="space-y-5">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start space-x-5 text-gray-600 dark:text-gray-400 text-lg leading-relaxed font-medium group/item">
                        <CheckCircle2 size={20} className="text-primary-500 flex-shrink-0 mt-1 transition-transform group-hover/item:scale-125" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
