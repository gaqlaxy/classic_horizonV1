import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { SearchFilter } from './SearchFilter';
import { motion } from 'framer-motion';

interface HeroProps {
    onExploreClick?: () => void;
    onSearch?: (criteria: { destination: string; experience: string }) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onSearch }) => {
  return (
    <section className="relative w-full mb-20 md:mb-32">
        <div className="relative w-full h-[85vh] md:h-[95vh] rounded-b-[2rem] md:rounded-b-[3rem] overflow-hidden mx-auto max-w-[100%] md:max-w-[98%] mt-0 md:mt-2">
        <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://picsum.photos/seed/travelhero9/1920/1080" 
            alt="Luxury Travel" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
        
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 container mx-auto">
            <div className="max-w-3xl space-y-6 md:space-y-8 mt-16 md:mt-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full pl-1 pr-4 py-1 border border-white/20"
            >
                <span className="bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">New</span>
                <span className="text-white text-xs font-medium flex items-center gap-1 cursor-pointer hover:gap-2 transition-all">
                Choose your destination <ArrowRight size={12} />
                </span>
            </motion.div>

            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-4xl md:text-7xl lg:text-8xl font-medium text-white leading-[1.1] tracking-tight"
            >
                Discover The World In <br />
                <span className="font-serif italic pr-2">Luxury</span> And Style.
            </motion.h1>

            <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-gray-200 max-w-lg text-sm md:text-base leading-relaxed font-light"
            >
                Tailored luxury travel experiences crafted exclusively for discerning adventurers seeking unparalleled journeys worldwide.
            </motion.p>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap items-center gap-4 pt-4"
            >
                <Button variant="white" icon={<ArrowUpRight size={18} className="text-gray-900" />} className="hover:scale-105 active:scale-95 transform transition-transform">
                Plan Your Journey
                </Button>
                <Button 
                    variant="glass" 
                    icon={<ArrowUpRight size={18} />} 
                    className="hover:scale-105 active:scale-95 transform transition-transform"
                    onClick={onExploreClick}
                >
                Explore Destinations
                </Button>
            </motion.div>
            </div>
        </div>
        </div>
        
        {/* Overlapping Search Filter */}
        <SearchFilter onSearch={onSearch} />
    </section>
  );
};