import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, MapPin } from 'lucide-react';
import { translations, personalInfo } from '../data/portfolioData';
import { useAppContext } from '../context/AppContext';

const Contact: React.FC = () => {
  const { language } = useAppContext();
  const t = translations[language];
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-padding bg-gray-50 dark:bg-gray-950 border-y dark:border-gray-800">
      <div className="container-max px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 mb-6">
              <div className="w-8 h-1 bg-primary-600 rounded-full" />
              <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
                Contact
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black mb-10 dark:text-white leading-tight tracking-tighter">
              Let's build something <br/><span className="text-gradient">Extraordinary</span>
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 leading-relaxed font-bold max-w-[500px]">
              Interested in collaborating or have a role in mind? Reach out via the form or through my professional channels.
            </p>

            <div className="grid grid-cols-1 gap-6 mb-16">
              {[
                { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: Linkedin, label: 'LinkedIn', value: 'vimalagowda', href: personalInfo.linkedin },
                { icon: MapPin, label: 'Location', value: personalInfo.location }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href || '#'}
                  className="premium-card p-6 flex items-center space-x-6 hover:border-primary-500/50 transition-all border-transparent group overflow-hidden"
                >
                  <div className="w-12 h-12 bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center text-primary-600 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-all">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{item.label}</p>
                    <p className="text-base font-black dark:text-white uppercase tracking-tighter">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-6">
              <a href={personalInfo.github} className="p-4 bg-white dark:bg-gray-900 rounded-2xl text-gray-400 hover:text-primary-600 shadow-sm border dark:border-gray-800 transition-all">
                <Github size={24} />
              </a>
              <a href={personalInfo.linkedin} className="p-4 bg-white dark:bg-gray-900 rounded-2xl text-gray-400 hover:text-primary-600 shadow-sm border dark:border-gray-800 transition-all">
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="premium-card p-10 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="subject" className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="How can I help you?"
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="input-field resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'loading'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-6 rounded-2xl font-black text-lg uppercase tracking-widest flex items-center justify-center space-x-3 transition-all ${
                  status === 'loading' 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-primary-600 text-white shadow-xl shadow-primary-600/30 hover:bg-primary-700'
                }`}
              >
                {status === 'loading' ? (
                  <span className="flex items-center">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3" />
                    Sending...
                  </span>
                ) : status === 'success' ? (
                  <span className="flex items-center"><Send size={20} className="mr-3" /> Sent Successfully!</span>
                ) : (
                  <span className="flex items-center">Send Message <Send size={20} className="ml-3" /></span>
                )}
              </motion.button>
              {status === 'error' && (
                <p className="text-red-500 text-xs font-black uppercase tracking-widest text-center mt-4">Failed to send. Please try again.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
