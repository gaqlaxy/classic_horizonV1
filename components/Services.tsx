import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ServiceCard: React.FC<{
  title: string;
  description: string;
  image?: string;
  tags: string[];
  isDark?: boolean;
  delay?: number;
}> = ({ title, description, image, tags, isDark = false, delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    whileHover={{ y: -10 }}
    className={`p-8 rounded-[2.5rem] flex flex-col justify-between h-[450px] relative group overflow-hidden transition-all duration-500 cursor-pointer shadow-sm hover:shadow-2xl border border-gray-100 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
  >
    {image && (
        <div className="absolute inset-0 opacity-100 transition-opacity duration-700 z-0">
             <img src={image} alt={title} className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700" />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500" />
        </div>
    )}
    
    <div className="flex justify-between items-start relative z-10">
      <h3 className={`text-2xl font-serif max-w-[200px] leading-tight transition-colors duration-300 ${image ? 'text-white' : (isDark ? 'text-white' : 'text-gray-900')}`}>{title}</h3>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-[-45deg] ${image ? 'bg-white/20 text-white backdrop-blur-md group-hover:bg-white group-hover:text-black' : (isDark ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-900')}`}>
        <ArrowRight size={20} />
      </div>
    </div>

    <div className="relative z-10 space-y-8">
      <p className={`text-base leading-relaxed transition-colors duration-300 ${image ? 'text-gray-200' : (isDark ? 'text-gray-300' : 'text-gray-500')}`}>
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span key={idx} className={`text-xs font-medium px-4 py-2 rounded-full border transition-colors duration-300 ${image ? 'border-white/30 text-white bg-white/10 backdrop-blur-md' : (isDark ? 'border-white/20 text-gray-300' : 'border-gray-200 text-gray-600 bg-gray-50')}`}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

export const Services: React.FC = () => {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-gray-900 mb-12"
        >
            What We Offer
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard 
             title="Private Jet Charters"
             description="Experience The Pinnacle Of Convenience And Comfort With Our Private Jet Charters."
             image="https://picsum.photos/seed/privatejet/600/800"
             tags={["luxurious seating", "privacy"]}
             delay={0}
          />
          <ServiceCard 
             title="Every Detail Effortlessly"
             description="Stay In Luxurious, Handpicked Accommodations At Stunning Global Locations."
             image="https://picsum.photos/seed/concierge_service/600/800"
             tags={["Dining", "Activities"]}
             delay={0.1}
          />
           <ServiceCard 
             title="Lifetime Adventures"
             description="Unlock Access To Unique And Exclusive Experiences That Few Can Offer."
             image="https://picsum.photos/seed/adventure_safari/600/800"
             tags={["Wildlife safari", "Museum visit"]}
             delay={0.2}
          />
           <ServiceCard 
             title="Luxury Accommodations"
             description="Our Handpicked Luxury Accommodations Range From Opulent Five-Star Hotels To Exclusive Private Villas."
             image="https://picsum.photos/seed/luxury_villa/600/800"
             tags={["Stunning views", "Top-tier amenities"]}
             delay={0.3}
          />
        </div>
      </div>
    </section>
  );
};