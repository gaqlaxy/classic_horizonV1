import React, { useState } from 'react';
import { Search, Calendar, MapPin, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { destinations } from '../data';

interface SearchFilterProps {
  onSearch?: (criteria: { destination: string; experience: string }) => void;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({ onSearch }) => {
  const [destination, setDestination] = useState('');
  const [experience, setExperience] = useState('');

  const handleSearch = () => {
    if (onSearch) {
      onSearch({ destination, experience });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8, type: "spring", stiffness: 50 }}
      className="container mx-auto px-4 md:px-6 relative z-30 -mt-10 lg:-mt-16"
    >
      <div className="bg-white rounded-[2rem] p-4 lg:p-6 shadow-2xl shadow-black/5 flex flex-col lg:flex-row items-center gap-4 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-100 max-w-6xl mx-auto border border-gray-50">
        
        {/* Destination Select */}
        <div className="w-full lg:w-[28%] px-4 py-3 lg:py-2 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
           <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-gray-400 group-hover:bg-white group-hover:text-black group-hover:shadow-sm transition-all shrink-0">
             <MapPin size={18} />
           </div>
           <div className="flex-1 min-w-0">
             <label className="block text-[10px] font-bold text-gray-900 uppercase tracking-widest mb-1">Destination</label>
             <div className="relative">
                 <select 
                   value={destination}
                   onChange={(e) => setDestination(e.target.value)}
                   className="w-full bg-transparent text-sm text-gray-600 outline-none font-medium appearance-none cursor-pointer truncate pr-4 relative z-10"
                 >
                    <option value="">Where to?</option>
                    {destinations.map((d) => (
                        <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                 </select>
             </div>
           </div>
        </div>

        {/* Dates (Visual Only for now) */}
        <div className="w-full lg:w-[24%] px-4 py-3 lg:py-2 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
           <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-gray-400 group-hover:bg-white group-hover:text-black group-hover:shadow-sm transition-all shrink-0">
             <Calendar size={18} />
           </div>
           <div className="flex-1 min-w-0">
             <label className="block text-[10px] font-bold text-gray-900 uppercase tracking-widest mb-1">Dates</label>
             <input type="text" placeholder="When?" className="w-full bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none font-medium truncate" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.type = 'text'} />
           </div>
        </div>

        {/* Style & Price */}
        <div className="w-full lg:w-[28%] px-4 py-3 lg:py-2 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
           <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-gray-400 group-hover:bg-white group-hover:text-black group-hover:shadow-sm transition-all shrink-0">
             <Compass size={18} />
           </div>
           <div className="flex-1 min-w-0">
             <label className="block text-[10px] font-bold text-gray-900 uppercase tracking-widest mb-1">Experience</label>
             <div className="relative">
                 <select 
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full bg-transparent text-sm text-gray-600 outline-none font-medium appearance-none cursor-pointer truncate pr-4 relative z-10"
                 >
                    <option value="">Any Style</option>
                    <option value="adventure">Adventure</option>
                    <option value="luxury">Ultra Luxury</option>
                    <option value="relaxation">Relaxation & Spa</option>
                    <option value="culture">Culture & History</option>
                 </select>
             </div>
           </div>
        </div>

        {/* Search Button */}
        <div className="w-full lg:w-[20%] pl-0 lg:pl-6 flex items-center justify-center lg:justify-end mt-2 lg:mt-0">
           <button 
             onClick={handleSearch}
             className="w-full bg-gray-900 hover:bg-black text-white rounded-2xl h-14 lg:h-16 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-lg active:scale-95"
           >
              <Search size={20} />
              <span className="font-medium">Search</span>
           </button>
        </div>
      </div>
    </motion.div>
  );
};