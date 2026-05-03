import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { translations, certifications } from '../data/portfolioData';
import { Award, ExternalLink } from 'lucide-react';

const AchievementsCertifications: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <section className="section-padding bg-white dark:bg-gray-950">
      <div className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Achievements */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="inline-flex items-center space-x-2 mb-4">
                <div className="w-8 h-1 bg-primary-600 rounded-full" />
                <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
                  {t.sections.achievements}
                </span>
              </div>
              <h2 className="text-4xl font-black dark:text-white uppercase tracking-tighter">Key Milestones</h2>
            </motion.div>

            <div className="space-y-6">
              {t.achievements.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="premium-card p-6 flex items-center space-x-6 border-l-4 border-l-primary-600"
                >
                  <Award size={24} className="text-primary-600 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300 font-bold uppercase tracking-widest text-[11px] leading-relaxed">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="inline-flex items-center space-x-2 mb-4">
                <div className="w-8 h-1 bg-indigo-600 rounded-full" />
                <span className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">
                  {t.sections.certifications}
                </span>
              </div>
              <h2 className="text-4xl font-black dark:text-white uppercase tracking-tighter">Verified Skills</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certifications.map((cert, i) => (
                <motion.a
                  key={i}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="premium-card p-8 group flex flex-col justify-between h-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-900/10 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <ExternalLink size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-black dark:text-white uppercase tracking-wider mb-2 group-hover:text-indigo-600 transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      {cert.provider}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsCertifications;
