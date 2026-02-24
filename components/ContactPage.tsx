import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Check, Mail, Phone, MapPin, Plane, Calendar, Globe, User, Briefcase } from 'lucide-react';
import { Button } from './Button';

export const ContactPage: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

  const travelStyles = [
    "Relaxation & Spa", "Adventure & Wildlife", "Culture & History",
    "Family Reunion", "Honeymoon / Romance", "Business / Corporate",
    "Food & Wine", "Cruise / Yacht"
  ];

  const toggleStyle = (style: string) => {
    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter(s => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen bg-surface pb-20"
    >
      <div className="container mx-auto px-6 md:px-12 py-12">
        <div className="text-center mb-16">
           <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm mb-4"
           >
              <Plane size={14} className="text-gray-900" />
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Start Planning</span>
           </motion.div>
           <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6">Curate Your Journey</h1>
           <p className="max-w-2xl mx-auto text-gray-500 text-lg">
             Tell us about your dream escape, and our luxury travel designers will craft a bespoke itinerary just for you.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Column: Contact Ticket & Visual */}
            <div className="lg:col-span-5 flex flex-col gap-8">
                
                {/* Visual Card */}
                <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.2 }}
                   className="relative rounded-[2.5rem] overflow-hidden h-[400px] shadow-xl group"
                >
                    <img src="https://picsum.photos/seed/planning/800/1000" alt="Travel Planning" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 text-white">
                        <Globe className="mb-4 opacity-80" size={32} />
                        <h3 className="text-2xl font-serif mb-2">Not sure where to go?</h3>
                        <p className="text-white/80 text-sm leading-relaxed">
                            Our team has explored over 100 countries. Let us inspire your next great adventure with personal recommendations.
                        </p>
                    </div>
                </motion.div>

                {/* "Boarding Pass" Contact Card */}
                <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.3 }}
                   className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100"
                >
                    <div className="bg-gray-900 p-6 flex justify-between items-center text-white">
                        <div>
                            <h3 className="font-serif text-xl">Classic Horizon Pass</h3>
                            <p className="text-gray-400 text-[10px] uppercase tracking-widest">Concierge Support</p>
                        </div>
                        <Plane className="text-white/20 rotate-45" size={40} />
                    </div>
                    <div className="p-6 relative">
                         {/* Dashed Line Effect */}
                         <div className="absolute top-0 left-0 right-0 -mt-3 flex justify-between px-4">
                             {[...Array(12)].map((_, i) => <div key={i} className="w-4 h-1 bg-surface rounded-full"></div>)}
                         </div>

                         <div className="space-y-6 pt-2">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">24/7 Priority Line</p>
                                    <p className="text-gray-900 font-medium">+1 (888) CLASSIC</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Itinerary Requests</p>
                                    <p className="text-gray-900 font-medium">design@classichorizon.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Global HQ</p>
                                    <p className="text-gray-900 font-medium">Beverly Hills, California</p>
                                </div>
                            </div>
                         </div>
                    </div>
                </motion.div>

            </div>

            {/* Right Column: The Trip Planner Form */}
            <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="lg:col-span-7"
            >
                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
                   {formState === 'success' ? (
                       <div className="flex flex-col items-center justify-center text-center py-20">
                           <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 animate-bounce">
                               <Check size={48} />
                           </div>
                           <h3 className="text-4xl font-serif text-gray-900 mb-4">Itinerary Requested!</h3>
                           <p className="text-gray-500 max-w-md text-lg leading-relaxed mb-8">
                               Your request has landed with our concierge team. We are already looking into flights and villas for you. Expect a call within 24 hours.
                           </p>
                           <Button onClick={() => setFormState('idle')} variant="outline" className="border-gray-200 text-gray-900 hover:bg-gray-50">
                               Plan Another Trip
                           </Button>
                       </div>
                   ) : (
                       <form onSubmit={handleSubmit} className="space-y-8">
                           
                           {/* Section 1: Destination */}
                           <div className="space-y-4">
                               <h3 className="text-xl font-medium text-gray-900 flex items-center gap-2">
                                   <span className="w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center">1</span>
                                   Where would you like to go?
                               </h3>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   <div className="space-y-2">
                                       <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Destination</label>
                                       <div className="relative">
                                           <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                           <input required type="text" className="w-full bg-gray-50 pl-12 pr-5 py-4 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all border border-transparent focus:border-gray-100" placeholder="e.g. Maldives, Paris, Kyoto..." />
                                       </div>
                                   </div>
                                   <div className="space-y-2">
                                       <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Preferred Dates</label>
                                       <div className="relative">
                                           <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                           <input type="text" onFocus={(e) => e.target.type = 'month'} onBlur={(e) => e.target.type = 'text'} className="w-full bg-gray-50 pl-12 pr-5 py-4 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all border border-transparent focus:border-gray-100" placeholder="Approximate Month/Year" />
                                       </div>
                                   </div>
                               </div>
                           </div>

                           <hr className="border-gray-100" />

                           {/* Section 2: Travel Style */}
                           <div className="space-y-4">
                               <h3 className="text-xl font-medium text-gray-900 flex items-center gap-2">
                                   <span className="w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center">2</span>
                                   How do you like to travel?
                               </h3>
                               <p className="text-sm text-gray-500 pl-8">Select all that apply to help us tailor your experience.</p>
                               <div className="flex flex-wrap gap-3 pl-8">
                                   {travelStyles.map((style) => (
                                       <button
                                           key={style}
                                           type="button"
                                           onClick={() => toggleStyle(style)}
                                           className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${selectedStyles.includes(style) ? 'bg-black text-white border-black transform scale-105 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:bg-gray-50'}`}
                                       >
                                           {style}
                                       </button>
                                   ))}
                               </div>
                           </div>

                           <hr className="border-gray-100" />

                           {/* Section 3: Details */}
                           <div className="space-y-4">
                               <h3 className="text-xl font-medium text-gray-900 flex items-center gap-2">
                                   <span className="w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center">3</span>
                                   Contact Details
                               </h3>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-0 md:pl-8">
                                    <div className="space-y-2">
                                       <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Full Name</label>
                                       <div className="relative">
                                           <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                           <input required type="text" className="w-full bg-gray-50 pl-12 pr-5 py-4 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all border border-transparent focus:border-gray-100" placeholder="John Doe" />
                                       </div>
                                   </div>
                                   <div className="space-y-2">
                                       <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Email Address</label>
                                       <div className="relative">
                                           <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                           <input required type="email" className="w-full bg-gray-50 pl-12 pr-5 py-4 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all border border-transparent focus:border-gray-100" placeholder="john@example.com" />
                                       </div>
                                   </div>
                               </div>
                               <div className="pl-0 md:pl-8 space-y-2">
                                   <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Additional Vision / Requests</label>
                                   <textarea rows={3} className="w-full bg-gray-50 px-5 py-4 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all border border-transparent focus:border-gray-100 resize-none" placeholder="Tell us about any special occasions, specific hotels you love, or allergies..." />
                               </div>
                           </div>

                           <div className="pt-4 pl-0 md:pl-8">
                               <Button 
                                disabled={formState === 'submitting'}
                                className="w-full h-16 text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1" 
                                icon={formState === 'submitting' ? null : <Plane size={20} className="ml-1" />}
                                type="submit"
                                fullRounded
                               >
                                   {formState === 'submitting' ? 'Processing...' : 'Request My Itinerary'}
                               </Button>
                           </div>
                       </form>
                   )}
                </div>
            </motion.div>

        </div>
      </div>
    </motion.div>
  );
};