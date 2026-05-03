import React from 'react';
import { motion } from 'framer-motion';
import { Github, GitBranch, GitPullRequest, Star, User } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const GithubActivity: React.FC = () => {
  // Mock data for contribution graph
  const weeks = Array.from({ length: 52 }, () => 
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 4))
  );

  const colors = [
    'bg-gray-100 dark:bg-gray-800', 
    'bg-primary-200 dark:bg-primary-900', 
    'bg-primary-400 dark:bg-primary-700', 
    'bg-primary-600 dark:bg-primary-500'
  ];

  const stats = [
    { label: 'Repositories', value: '24', icon: GitBranch },
    { label: 'Contributions', value: '840+', icon: GitPullRequest },
    { label: 'GitHub Stars', value: '45', icon: Star },
    { label: 'Followers', value: '120', icon: User },
  ];

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900 border-y dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-4 dark:text-white flex items-center justify-center">
            <Github className="mr-4" size={40} /> Proof of Work
          </h2>
          <p className="text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest text-sm">Active Contributions & Open Source Impact</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-3xl border dark:border-gray-700 shadow-sm flex items-center justify-between group hover:border-primary-500 transition-colors"
            >
              <div>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                <p className="text-3xl font-black dark:text-white text-gray-900">{stat.value}</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-2xl group-hover:bg-primary-500 group-hover:text-white transition-colors">
                <stat.icon size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[3rem] border dark:border-gray-700 shadow-lg overflow-x-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-500">
                <img src={`https://github.com/${personalInfo.github.split('/').pop()}.png`} alt="GitHub Avatar" />
              </div>
              <div>
                <p className="font-black dark:text-white text-gray-900 px-3">@{personalInfo.github.split('/').pop()}</p>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest px-3">Contribution Graph</p>
              </div>
            </div>
            <a 
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-sm font-bold flex items-center space-x-2 hover:scale-105 transition-transform"
            >
              <Github size={18} />
              <span>Follow on GitHub</span>
            </a>
          </div>

          <div className="flex gap-[3px] min-w-[800px]">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((day, di) => (
                  <div 
                    key={di} 
                    className={`w-[13px] h-[13px] rounded-sm transition-colors hover:ring-2 hover:ring-primary-400 cursor-help ${colors[day]}`}
                    title={`Contributions on week ${wi + 1}, day ${di + 1}`}
                  />
                ))}
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-end space-x-2 text-xs font-bold text-gray-400">
            <span>Less</span>
            {colors.map((c, i) => (
              <div key={i} className={`w-[13px] h-[13px] rounded-sm ${c}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GithubActivity;
