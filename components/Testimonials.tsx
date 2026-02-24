import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    text: "Our trip to the Maldives was nothing short of magical. The attention to detail, from our private villa to the personalized excursions, was impeccable.",
    author: "Sarah L.",
    role: "Luxury Traveler",
    image: "https://picsum.photos/seed/islandresort/600/600",
    avatar: "https://picsum.photos/seed/userSarah/100/100",
    location: "Maldives"
  },
  {
    id: 2,
    text: "A truly transformative experience in Kyoto. The tea ceremony arrangement and private temple access were privileges we will never forget.",
    author: "James R.",
    role: "Culture Enthusiast",
    image: "https://picsum.photos/seed/kyototemple/600/600",
    avatar: "https://picsum.photos/seed/userJames/100/100",
    location: "Kyoto"
  },
  {
    id: 3,
    text: "Safari in Tanzania exceeded all expectations. The lodge was luxurious and the game drives were perfectly timed. We saw the big five on day one!",
    author: "Emily & Mark",
    role: "Honeymooners",
    image: "https://picsum.photos/seed/safarilodge/600/600",
    avatar: "https://picsum.photos/seed/userEmily/100/100",
    location: "Serengeti"
  },
  {
    id: 4,
    text: "The private yacht tour around the Greek Islands was the highlight of our summer. Professional crew and stunning hidden bays.",
    author: "Michael T.",
    role: "Adventure Seeker",
    image: "https://picsum.photos/seed/greeceyacht/600/600",
    avatar: "https://picsum.photos/seed/userMike/100/100",
    location: "Greece"
  }
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[activeIndex];
  const next = testimonials[(activeIndex + 1) % testimonials.length];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-gray-900 mb-16"
        >
            Hear From Our Clients
        </motion.h2>
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-center">
           {/* Left Large Image */}
           <div className="w-full lg:w-1/3">
             <div className="aspect-square rounded-[2.5rem] overflow-hidden relative shadow-lg">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.img 
                        key={current.id}
                        src={current.image} 
                        alt={current.location}
                        custom={direction}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }} 
                        transition={{ duration: 0.6 }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
                
                <div className="absolute bottom-6 left-6 flex items-center gap-3 z-10">
                   <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                     <img src={current.avatar} alt={current.author} className="w-full h-full object-cover" />
                   </div>
                   <span className="text-white font-medium text-sm drop-shadow-md shadow-black">— {current.author}</span>
                </div>
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
             </div>
           </div>

           {/* Middle Content */}
           <div className="w-full lg:w-1/3 space-y-8 min-h-[300px] flex flex-col justify-center">
             <Quote className="text-blue-100 w-12 h-12 fill-current" />
             
             <AnimatePresence mode="wait">
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                >
                    <p className="text-xl md:text-2xl leading-relaxed text-gray-800 font-light">
                    "{current.text}"
                    </p>
                    
                    <div className="flex items-center gap-4 pt-8">
                    <div>
                        <h4 className="font-bold text-sm text-gray-900">— {current.author}</h4>
                        <span className="text-xs text-gray-400 uppercase tracking-wide">{current.role}</span>
                    </div>
                    <div className="ml-auto flex items-center gap-1 text-xs font-medium text-gray-400">
                        <span className="text-gray-900">{activeIndex + 1}</span>
                        <span>/</span>
                        <span>{testimonials.length}</span>
                    </div>
                    </div>
                </motion.div>
             </AnimatePresence>
           </div>

           {/* Right Preview & Nav */}
           <div className="w-full lg:w-1/3 flex flex-col items-end gap-6">
              <div className="flex gap-3">
                  <button 
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all text-gray-900"
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 active:scale-95 transition-all"
                    aria-label="Next testimonial"
                  >
                    <ArrowRight size={20} />
                  </button>
              </div>
              
              <div className="relative">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 text-right">Up Next</p>
                 <motion.div 
                    key={next.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-48 h-32 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md"
                    onClick={handleNext}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <img src={next.image} alt={next.location} className="w-full h-full object-cover transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-3 left-3 text-white">
                         <div className="text-[10px] font-medium opacity-80 uppercase tracking-wider">{next.location}</div>
                         <div className="text-sm font-bold">{next.author}</div>
                    </div>
                </motion.div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};