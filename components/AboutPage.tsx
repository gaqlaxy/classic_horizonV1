import React from 'react';
import { motion } from 'framer-motion';
import { About } from './About';
import { Testimonials } from './Testimonials';
import { CTA } from './CTA';

export const AboutPage: React.FC = () => {
  return (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-24 min-h-screen bg-surface"
    >
        {/* Simple Hero for About */}
        <div className="container mx-auto px-6 md:px-12 py-12 text-center">
            <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6">Our Story</h1>
            <p className="max-w-2xl mx-auto text-gray-500 text-lg">
                Founded on the belief that travel is the only thing you buy that makes you richer. We curate journeys, not just trips.
            </p>
        </div>

        <About />
        
        <div className="container mx-auto px-6 md:px-12 py-12">
            <div className="bg-gray-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
                    <p className="max-w-3xl mx-auto text-gray-300 leading-relaxed">
                        We don't just book hotels and flights. We orchestrate experiences. Every itinerary is a blank canvas, painted with the colors of culture, adventure, and relaxation, tailored specifically to your palette.
                    </p>
                </div>
                {/* Decorative background circle */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-gray-800 to-gray-900 opacity-50 z-0" />
            </div>
        </div>

        <Testimonials />
        <CTA />
    </motion.div>
  );
};