import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { motion } from 'framer-motion';

export const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-white rounded-[3rem] p-4 md:p-6 shadow-sm flex flex-col lg:flex-row gap-6">
          
          {/* Left Visual Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 bg-blue-50/50 rounded-[2.5rem] relative overflow-hidden min-h-[400px]"
          >
             {/* Abstract Image Composition */}
             <motion.div 
               animate={{ rotate: [-6, -4, -6] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-10 left-10 w-48 h-64 rounded-2xl overflow-hidden shadow-xl transform -rotate-6 z-10 border-4 border-white"
             >
                <img src="https://picsum.photos/seed/sailing/400/500" alt="Sailing" className="w-full h-full object-cover" />
             </motion.div>
             <motion.div 
               animate={{ rotate: [3, 5, 3] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute bottom-10 right-10 w-56 h-40 rounded-2xl overflow-hidden shadow-xl transform rotate-3 z-20 border-4 border-white"
             >
                <img src="https://picsum.photos/seed/poolside/400/300" alt="Pool" className="w-full h-full object-cover" />
             </motion.div>
             
             {/* Center Button-like element */}
             <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                <motion.div 
                   whileHover={{ scale: 1.05 }}
                   className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg flex items-center gap-3 pointer-events-auto cursor-pointer transition-transform"
                >
                   <div className="text-left">
                     <span className="block text-xl font-medium text-gray-900 leading-none">Have a</span>
                     <span className="block text-xl font-medium text-gray-900 leading-none">Question?</span>
                   </div>
                   <div className="relative">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                        <img src="https://picsum.photos/seed/supportagent/100/100" alt="Support" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-black text-white p-1 rounded-full">
                         <ArrowUpRight size={10} />
                      </div>
                   </div>
                </motion.div>
             </div>
          </motion.div>

          {/* Right Text Area */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="lg:w-1/2 bg-white rounded-[2.5rem] flex flex-col justify-center items-center text-center p-12 lg:p-20 border border-gray-100"
          >
             <h2 className="text-5xl md:text-6xl font-medium text-gray-900 mb-6">
               Your Journey <br /> Awaits
             </h2>
             <p className="text-gray-500 mb-10 max-w-sm">
               Let us craft an extraordinary travel experience tailored just for you.
             </p>
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="primary" icon={<ArrowUpRight size={18} />}>
                Start Planning Now
                </Button>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};