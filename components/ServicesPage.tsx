import React from 'react';
import { motion } from 'framer-motion';
import { Services } from './Services';
import { CTA } from './CTA';
import { Check } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const premiumServices = [
    "Private Jet & Yacht Chartering",
    "VIP Airport Meet & Greet",
    "24/7 Lifestyle Concierge",
    "Exclusive Access to Sold-Out Events",
    "Security & Bodyguard Services",
    "Personal Shopping & Styling"
  ];

  return (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-24 min-h-screen bg-surface"
    >
        {/* Simple Hero for Services */}
        <div className="container mx-auto px-6 md:px-12 py-12 text-center">
            <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6">Exceptional Services</h1>
            <p className="max-w-2xl mx-auto text-gray-500 text-lg">
                Going beyond the expected to deliver the extraordinary.
            </p>
        </div>

        <Services />

        {/* Extra Premium Services List */}
        <div className="container mx-auto px-6 md:px-12 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                     <img src="https://picsum.photos/seed/privatejet/800/600" alt="Private Jet" className="rounded-[2.5rem] shadow-xl w-full" />
                </div>
                <div>
                    <h2 className="text-4xl font-medium text-gray-900 mb-8">Beyond The Itinerary</h2>
                    <div className="grid grid-cols-1 gap-4">
                        {premiumServices.map((service, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                                    <Check size={16} />
                                </div>
                                <span className="text-gray-800 font-medium">{service}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        <CTA />
    </motion.div>
  );
};