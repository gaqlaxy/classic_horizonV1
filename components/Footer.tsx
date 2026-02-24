import React from 'react';
import { ArrowUpRight, Instagram, Facebook, Mail, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-0 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-medium text-gray-900 mb-4"
        >
          Get In Touch
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 max-w-lg mb-10 text-sm"
        >
          We create exceptional journeys, enhancing lives through superior experiences, unmatched luxury, and thoughtful craftsmanship.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center bg-white rounded-full p-2 pl-6 shadow-sm border border-gray-100 w-full max-w-md mb-12 focus-within:shadow-md transition-shadow"
        >
           <input 
             type="email" 
             placeholder="contact@classichorizon.com" 
             className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400 text-sm"
             readOnly
           />
           <button className="w-10 h-10 bg-black rounded-full text-white flex items-center justify-center hover:bg-gray-800 transition-colors transform hover:scale-105 active:scale-95">
             <ArrowUpRight size={18} />
           </button>
        </motion.div>

        <div className="flex gap-4 mb-20">
           {[Facebook, Mail, Instagram, Linkedin].map((Icon, i) => (
             <motion.a 
                key={i} 
                href="#" 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                whileHover={{ y: -5 }}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:border-gray-300 transition-all"
             >
                <Icon size={16} />
             </motion.a>
           ))}
        </div>
      </div>
      
      {/* Large Background Text */}
      <motion.div 
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full overflow-hidden leading-none select-none pointer-events-none opacity-5"
      >
         <span className="text-[13vw] font-bold text-gray-900 block text-center -mb-[2vw] whitespace-nowrap">Classic Horizon</span>
      </motion.div>
    </footer>
  );
};