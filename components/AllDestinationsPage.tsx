import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, ArrowRight, Clock, ChevronDown, X, Filter } from 'lucide-react';
import { destinations, DestinationData } from '../data';
import { CTA } from './CTA';

interface AllDestinationsPageProps {
  onSelect: (destination: DestinationData) => void;
  searchCriteria?: { destination: string; experience: string } | null;
}

export const AllDestinationsPage: React.FC<AllDestinationsPageProps> = ({ onSelect, searchCriteria }) => {
  const [sortOption, setSortOption] = useState<string>('recommended');
  // Local filter state initialized from props if available
  const [activeSearch, setActiveSearch] = useState(searchCriteria);

  const parsePrice = (priceStr: string) => {
    return Number(priceStr.replace(/[^0-9]/g, ''));
  };

  const filteredAndSortedDestinations = useMemo(() => {
    let result = [...destinations];

    // Filter Logic
    if (activeSearch) {
        if (activeSearch.destination) {
            const term = activeSearch.destination.toLowerCase();
            result = result.filter(d => 
                d.name.toLowerCase().includes(term) || 
                d.country.toLowerCase().includes(term) ||
                d.location.toLowerCase().includes(term)
            );
        }

        if (activeSearch.experience) {
            const exp = activeSearch.experience.toLowerCase();
            result = result.filter(d => {
                // Check tags for experience keywords
                if (exp === 'adventure') return d.tags.some(t => ['adventure', 'hiking', 'diving', 'safari', 'nature'].includes(t.toLowerCase()));
                if (exp === 'luxury') return d.tags.some(t => ['luxury', 'modern luxury', 'romance'].includes(t.toLowerCase())) || parsePrice(d.price) >= 4000;
                if (exp === 'relaxation') return d.tags.some(t => ['beach', 'wellness', 'spa', 'romance'].includes(t.toLowerCase()));
                if (exp === 'culture') return d.tags.some(t => ['culture', 'history', 'city', 'art', 'wonders'].includes(t.toLowerCase()));
                return true;
            });
        }
    }

    // Sort Logic
    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case 'price-high':
        result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // recommended/default order (by ID usually)
        result.sort((a, b) => a.id - b.id);
        break;
    }
    return result;
  }, [sortOption, activeSearch]);

  const clearFilters = () => {
    setActiveSearch(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen bg-surface"
    >
      <div className="container mx-auto px-6 md:px-12 py-12 text-center">
        <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6">All Destinations</h1>
        <p className="max-w-2xl mx-auto text-gray-500 text-lg">
          Browse our exclusive collection of handpicked luxury destinations.
        </p>
      </div>

      <div className="container mx-auto px-6 md:px-12 pb-20">
        
        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
           
           {/* Active Filter Display */}
           <div className="flex items-center gap-2">
              {activeSearch && (activeSearch.destination || activeSearch.experience) ? (
                  <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
                      <Filter size={16} className="text-gray-500" />
                      <span className="text-sm font-medium text-gray-900">
                          Searching: 
                          {activeSearch.destination && <span className="ml-1 font-bold">"{activeSearch.destination}"</span>}
                          {activeSearch.experience && <span className="ml-1 capitalize">• {activeSearch.experience}</span>}
                      </span>
                      <button 
                        onClick={clearFilters}
                        className="ml-2 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                          <X size={14} />
                      </button>
                  </div>
              ) : (
                  <p className="text-sm text-gray-500">Showing all {destinations.length} destinations</p>
              )}
           </div>

           {/* Sorting */}
           <div className="relative inline-block w-full md:w-auto">
              <select 
                value={sortOption} 
                onChange={(e) => setSortOption(e.target.value)}
                className="w-full md:w-auto appearance-none bg-white border border-gray-200 text-gray-900 text-sm font-medium rounded-full pl-6 pr-12 py-3 shadow-sm hover:border-gray-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-black/5 transition-all cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
           </div>
        </div>

        {filteredAndSortedDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedDestinations.map((destination, index) => (
                <motion.div
                layout
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                onClick={() => onSelect(destination)}
                className="group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
                >
                <div className="h-72 overflow-hidden relative">
                    <img 
                    src={destination.image} 
                    alt={destination.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
                    
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-current" />
                    {destination.rating}
                    </div>

                    <div className="absolute bottom-6 left-6 text-white">
                        <span className="block text-xs font-bold uppercase tracking-widest opacity-80 mb-1">{destination.country}</span>
                        <h3 className="text-2xl font-serif">{destination.name}</h3>
                    </div>
                </div>
                
                <div className="p-6">
                    <p className="text-gray-500 text-sm line-clamp-2 mb-6 leading-relaxed">
                        {destination.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <Clock size={16} />
                        {destination.duration}
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-gray-900">{destination.price}</span>
                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                            <ArrowRight size={14} />
                        </div>
                    </div>
                    </div>
                </div>
                </motion.div>
            ))}
            </div>
        ) : (
            <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-gray-100">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <SearchFilterIcon size={24} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No destinations found</h3>
                <p className="text-gray-500 max-w-md mx-auto mb-6">We couldn't find any destinations matching your criteria. Try adjusting your search or clear filters to see all options.</p>
                <button 
                    onClick={clearFilters}
                    className="px-6 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-black transition-colors"
                >
                    Clear Filters
                </button>
            </div>
        )}
      </div>
      
      <CTA />
    </motion.div>
  );
};

// Helper icon for empty state
const SearchFilterIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);
