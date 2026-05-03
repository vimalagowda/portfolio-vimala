import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { translations, skills } from '../data/portfolioData';
import { Code2, Brain, Database, Wrench, Binary, Search } from 'lucide-react';

const Skills: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  const skillCategories = [
    { 
      title: "Programming", 
      items: skills.programming, 
      icon: Code2,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-900/20"
    },
    { 
      title: "ML Frameworks", 
      items: skills.mlFrameworks, 
      icon: Brain,
      color: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-900/20"
    },
    { 
      title: "Computer Vision", 
      items: skills.computerVision, 
      icon: Binary,
      color: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-900/20"
    },
    { 
      title: "NLP", 
      items: skills.nlp, 
      icon: Search,
      color: "text-orange-500",
      bg: "bg-orange-50 dark:bg-orange-900/20"
    },
    { 
      title: "Tools & DevOps", 
      items: skills.tools, 
      icon: Wrench,
      color: "text-pink-500",
      bg: "bg-pink-50 dark:bg-pink-900/20"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-white dark:bg-gray-950">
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
              {t.sections.skills}
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6 dark:text-white tracking-tighter leading-tight">
            Technical <span className="text-gradient">Versatility</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs">Architecting intelligent ecosystems</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="premium-card p-10 flex flex-col min-h-[220px]"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <category.icon size={24} />
                </div>
                <h3 className="text-xl font-black dark:text-white uppercase tracking-tighter">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-1.5 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-[10px] font-black uppercase tracking-widest border dark:border-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
