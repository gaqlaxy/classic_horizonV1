import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { destinations, DestinationData } from '../data';

interface DestinationsProps {
  onSelect: (destination: DestinationData) => void;
  onViewAll?: () => void;
}

export const Destinations: React.FC<DestinationsProps> = ({ onSelect, onViewAll }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % destinations.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  const activeDestination = destinations[activeIndex];
  const nextDestination = destinations[(activeIndex + 1) % destinations.length];

  // Animation variants for the sliding effect
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 200 : -200,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="destinations-section" className="py-20 bg-surface overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header - Mobile & Desktop */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-6">
           <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-gray-900 leading-tight"
          >
            Destinations <br /> You'll Love
          </motion.h2>

          <div className="flex items-center gap-4 justify-between md:justify-start w-full md:w-auto">
              {/* Navigation Arrows */}
              <div className="flex gap-3">
                 <button 
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all active:scale-95 bg-white"
                    aria-label="Previous destination"
                >
                    <ArrowLeft size={20} />
                </button>
                <button 
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all active:scale-95 bg-white"
                    aria-label="Next destination"
                >
                    <ArrowRight size={20} />
                </button>
              </div>

              {onViewAll && (
                <button 
                    onClick={onViewAll}
                    className="hidden md:flex items-center gap-2 px-6 py-3 bg-white rounded-full text-sm font-bold text-gray-900 shadow-sm hover:shadow-md transition-all border border-gray-100"
                >
                    View All
                    <ArrowRight size={16} />
                </button>
              )}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Main Active Card (Span 8 cols on desktop, full on mobile) */}
            <div className="lg:col-span-8 h-[500px] md:h-[600px] relative w-full">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.div
                        key={activeDestination.id}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                            scale: { duration: 0.2 }
                        }}
                        className="w-full h-full cursor-pointer"
                        onClick={() => onSelect(activeDestination)}
                    >
                         <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative shadow-2xl group">
                            <img src={activeDestination.image} alt={activeDestination.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                            
                            <div className="absolute top-6 left-6 md:top-8 md:left-8 flex flex-wrap gap-2">
                                {activeDestination.tags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium border border-white/10">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="absolute bottom-8 left-6 right-6 md:bottom-10 md:left-8 md:right-8 text-white">
                                <motion.div 
                                    initial={{ y: 20, opacity: 0 }} 
                                    animate={{ y: 0, opacity: 1 }} 
                                    transition={{ delay: 0.2 }}
                                >
                                    <h3 className="text-3xl md:text-5xl font-serif mb-3">{activeDestination.name}</h3>
                                    <div className="flex items-center gap-2 text-white/80 mb-4">
                                        <MapPin size={18} />
                                        <span>{activeDestination.location}</span>
                                    </div>
                                    <p className="line-clamp-2 text-white/70 max-w-lg text-sm md:text-base mb-6 hidden md:block">
                                        {activeDestination.description}
                                    </p>
                                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b border-white/30 pb-1 inline-block hover:border-white transition-colors">
                                        Discover 
                                        <ArrowRight size={14} />
                                    </div>
                                </motion.div>
                            </div>
                         </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Side Preview / Info (Hidden on Mobile, Visible on Desktop) */}
            <div className="hidden lg:block lg:col-span-4 h-full pl-8">
                 <div className="h-full flex flex-col justify-center space-y-8">
                    <div>
                         <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4">Up Next</p>
                         <div 
                           className="group cursor-pointer relative rounded-[2rem] overflow-hidden h-64 w-full shadow-lg"
                           onClick={handleNext}
                         >
                            <img src={nextDestination.image} alt={nextDestination.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                             <div className="absolute bottom-6 left-6 text-white">
                                 <h4 className="text-2xl font-serif">{nextDestination.name}</h4>
                                 <p className="text-sm opacity-80">{nextDestination.country}</p>
                             </div>
                             <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full">
                                <ArrowRight className="text-white" size={16} />
                             </div>
                         </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-500 text-sm">Starting from</span>
                            <span className="text-xl font-bold text-gray-900">{activeDestination.price}</span>
                        </div>
                        <div className="flex items-center justify-between mb-8">
                             <span className="text-gray-500 text-sm">Duration</span>
                             <span className="text-gray-900 font-medium">{activeDestination.duration}</span>
                        </div>
                         <button 
                            onClick={() => onSelect(activeDestination)}
                            className="w-full py-4 rounded-xl bg-gray-900 text-white font-bold hover:bg-black transition-colors flex items-center justify-center gap-2"
                        >
                            View Details
                            <ArrowRight size={16} />
                        </button>
                    </div>
                 </div>
            </div>

             {/* Mobile View All Button (visible only on mobile) */}
             <div className="col-span-1 md:hidden mt-2">
                 {onViewAll && (
                    <button 
                        onClick={onViewAll}
                        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white rounded-xl text-sm font-bold text-gray-900 shadow-sm border border-gray-100 active:bg-gray-50"
                    >
                        View All Destinations
                        <ArrowRight size={16} />
                    </button>
                  )}
             </div>

        </div>
      </div>
    </section>
  );
};