import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { translations, personalInfo } from '../data/portfolioData';
import { GraduationCap, MapPin, Briefcase } from 'lucide-react';

const About: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900 border-y dark:border-gray-800">
      <div className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative p-4">
              <div className="absolute inset-0 bg-primary-600 rounded-[40px] rotate-3 opacity-5" />
              <img
                src={personalInfo.profileImage}
                alt="About"
                className="w-full max-w-[440px] mx-auto rounded-[32px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center space-x-2 mb-6">
              <div className="w-8 h-1 bg-primary-600 rounded-full" />
              <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
                {t.sections.about}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black mb-8 dark:text-white leading-tight tracking-tighter">
              Pioneering the Future of <br/><span className="text-gradient">Artificial Intelligence</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed max-w-[580px]">
              <p>
                {t.personal.about}
              </p>
            </div>

            <div className="mt-12 p-8 bg-white dark:bg-gray-800 rounded-[24px] border dark:border-gray-700 shadow-sm">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6 underline decoration-primary-500/30 underline-offset-8">
                {language === 'en' ? 'Research Focus' : 'Forschungsschwerpunkt'}
              </h4>
              <div className="flex flex-wrap gap-3">
                {(language === 'en' 
                  ? ['Large Language Models', 'Computer Vision', 'Reinforcement Learning', 'AI Ethics']
                  : ['Large Language Models', 'Computer Vision', 'Reinforcement Learning', 'KI-Ethik']
                ).map((tag, i) => (
                  <span key={i} className="px-5 py-2 bg-gray-50 dark:bg-gray-900 border dark:border-gray-700 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
