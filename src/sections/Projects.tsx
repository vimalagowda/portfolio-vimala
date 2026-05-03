import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { translations } from '../data/portfolioData';
import { ExternalLink, Tag, FileText, Github, Layers, Target, Cpu } from 'lucide-react';

const Projects: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];
  const [filter, setFilter] = React.useState('All');

  const categories = ['All', ...new Set(t.projects.map(p => p.category))];
  
  const filteredProjects = t.projects.filter(p => 
    filter === 'All' || p.category === filter
  );

  return (
    <section id="projects" className="section-padding bg-white dark:bg-gray-950">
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
              Portfolio
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6 dark:text-white tracking-tighter leading-tight">
            Impactful <span className="text-gradient">Innovations</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs">Translating research into production</p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? 'bg-primary-600 text-white shadow-xl shadow-primary-600/30' 
                    : 'bg-gray-50 dark:bg-gray-900 text-gray-400 border dark:border-gray-800 hover:border-primary-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="premium-card flex flex-col h-full overflow-hidden group"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-lg text-[8px] font-black uppercase tracking-widest text-primary-600 shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-black mb-3 dark:text-white group-hover:text-primary-600 transition-colors uppercase tracking-tighter leading-tight">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed font-medium line-clamp-2">
                  {project.description}
                </p>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border dark:border-gray-800 mb-6">
                  <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">
                    {project.metrics}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-primary-50 dark:bg-primary-900/10 text-primary-600 rounded-md text-[8px] font-black uppercase tracking-widest border border-primary-100 dark:border-primary-900/30">
                        {tag}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-[8px] font-black text-gray-400 self-center">+{project.tech.length - 3}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t dark:border-gray-800">
                    <div className="flex space-x-4">
                      {project.github && (
                        <a 
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-[9px] font-black text-gray-400 hover:text-primary-600 transition-colors uppercase tracking-widest"
                        >
                          <Github size={14} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                    <a 
                      href="#" 
                      className="flex items-center space-x-2 text-[9px] font-black text-primary-600 hover:translate-x-1 transition-transform uppercase tracking-widest"
                    >
                      <span>Preview</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
