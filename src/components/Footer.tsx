import React from 'react';
import { useAppContext } from '../context/AppContext';
import { translations } from '../data/portfolioData';

const Footer: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <footer className="py-16 bg-gray-50 dark:bg-gray-950 border-t dark:border-gray-800">
      <div className="container-max px-6 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">
          {t.footer}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
