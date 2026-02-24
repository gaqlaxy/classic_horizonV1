import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, Clock, MapPin, Check, Calendar, ArrowRight, Minus, Plus, User, Wifi, Coffee, Utensils, Waves, Sun, Wind, Luggage, HeartHandshake, Map, ChevronDown, ChevronUp } from 'lucide-react';
import { DestinationData, RoomType } from '../data';
import { Button } from './Button';

interface DestinationDetailProps {
  destination: DestinationData;
  onBack: () => void;
}

interface ItineraryItemProps {
  item: { day: number; title: string; desc: string };
}

const ItineraryItem: React.FC<ItineraryItemProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div id={`day-${item.day}`} className="flex gap-6 relative scroll-mt-48">
         <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shrink-0 text-sm font-bold z-10 shadow-lg ring-4 ring-white cursor-pointer hover:bg-gray-800 transition-colors relative"
        >
            {item.day}
        </button>
        <div className="pt-1 flex-1">
            <div 
                className="flex justify-between items-start cursor-pointer group" 
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-gray-600 transition-colors">{item.title}</h3>
                <div className="text-gray-400 group-hover:text-gray-900 transition-colors">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
            </div>
             <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="text-gray-500 text-sm leading-relaxed mt-2 pb-4">
                            {item.desc}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
};

export const DestinationDetail: React.FC<DestinationDetailProps> = ({ destination, onBack }) => {
  const [travelers, setTravelers] = useState(2);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<RoomType>(destination.accommodation.roomTypes[0]);
  const [activeSection, setActiveSection] = useState('about');
  const [bookingState, setBookingState] = useState<'idle' | 'processing' | 'success'>('idle');

  // Helper to parse price string (e.g. "$2,500" or "+$800")
  const parsePrice = (str: string) => Number(str.replace(/[^0-9]/g, ''));

  const basePrice = parsePrice(destination.price);
  const roomUpgradePrice = parsePrice(selectedRoom.price);
  const totalPrice = (basePrice + roomUpgradePrice) * travelers;

  // Amenity icon mapping (simplified)
  const getIcon = (amenity: string) => {
    if (amenity.includes('Wifi')) return <Wifi size={16} />;
    if (amenity.includes('Pool')) return <Waves size={16} />;
    if (amenity.includes('Dining') || amenity.includes('Grill') || amenity.includes('Chocolate')) return <Utensils size={16} />;
    if (amenity.includes('Spa')) return <Sun size={16} />;
    if (amenity.includes('View') || amenity.includes('Observatory')) return <Wind size={16} />;
    return <Coffee size={16} />;
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky navs (Top Nav + Section Nav)
      const headerOffset = 140; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const scrollToBooking = () => {
    const element = document.getElementById('booking-card');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBook = () => {
    if (!startDate || !endDate) {
        // Find the date inputs and shake them or focus them? 
        // For now, just a quick alert or visual cue could work, 
        // but let's just highlight the card border or something.
        // Simple alert for MVP:
        alert("Please select your travel dates to continue.");
        scrollToBooking();
        return;
    }
    setBookingState('processing');
    
    // Simulate API delay
    setTimeout(() => {
        setBookingState('success');
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white min-h-screen pb-24 md:pb-20"
    >
      {/* Hero Section */}
      <div className="relative h-[65vh] md:h-[80vh] w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full z-0">
             <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                src={destination.image} 
                alt={destination.name} 
                className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
        </div>

        <div className="absolute top-24 md:top-28 left-6 md:left-12 z-20">
             <button 
               onClick={onBack}
               className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 hover:bg-white/20"
             >
                <ArrowLeft size={16} /> <span>Back to Explore</span>
             </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 container mx-auto">
            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="max-w-4xl"
            >
                <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-4 text-white/90 text-sm font-medium">
                    <span className="flex items-center gap-1 bg-yellow-400/20 backdrop-blur-sm px-2 py-1 rounded text-yellow-300 border border-yellow-400/30">
                        <Star size={14} fill="currentColor" /> {destination.rating} ({destination.reviews})
                    </span>
                    <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded border border-white/20">
                        <Clock size={14} /> {destination.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded border border-white/20">
                        <MapPin size={14} /> {destination.country}
                    </span>
                </div>
                <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif text-white mb-2 md:mb-6">
                    {destination.name}
                </h1>
            </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 md:px-12 -mt-16 md:-mt-20 relative z-30">
         <div className="flex flex-col lg:flex-row gap-8 md:gap-12">
            
            {/* Left Main Content */}
            <div className="lg:w-2/3 space-y-6 md:space-y-8">
                
                {/* Sticky Section Nav */}
                <div className="sticky top-20 md:top-24 z-40 bg-white/90 backdrop-blur-md p-1.5 md:p-2 rounded-2xl border border-gray-100 shadow-lg shadow-black/5 flex gap-2 overflow-x-auto no-scrollbar">
                    {[
                        { id: 'about', label: 'Overview', icon: <Map size={14} /> },
                        { id: 'itinerary', label: 'Itinerary', icon: <Calendar size={14} /> },
                        { id: 'accommodation', label: 'Stay', icon: <Coffee size={14} /> },
                        { id: 'tips', label: 'Tips', icon: <Luggage size={14} /> }
                    ].map((section) => (
                        <button
                            key={section.id}
                            onClick={() => scrollToSection(section.id)}
                            className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                                activeSection === section.id 
                                ? 'bg-black text-white shadow-md' 
                                : 'bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                        >
                            {section.icon}
                            {section.label}
                        </button>
                    ))}
                </div>

                {/* About Section */}
                <div id="about" className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-xl scroll-mt-32">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">About the Destination</h2>
                    <p className="text-gray-600 leading-relaxed text-base md:text-lg font-light mb-6 md:mb-8">
                        {destination.longDescription}
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                        {destination.tags.map((tag, i) => (
                            <div key={i} className="bg-gray-50 rounded-xl p-3 md:p-4 text-center">
                                <span className="text-xs md:text-sm font-medium text-gray-900 capitalize">{tag}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Itinerary Section */}
                <div id="itinerary" className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-xl scroll-mt-32">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 gap-4">
                        <h2 className="text-xl md:text-2xl font-bold text-gray-900">Daily Itinerary</h2>
                        
                        {/* Day Quick Jump */}
                        <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-full pb-2 md:pb-0">
                            {destination.itinerary.map((item) => (
                                <button
                                    key={item.day}
                                    onClick={() => scrollToSection(`day-${item.day}`)}
                                    className="w-8 h-8 rounded-full bg-gray-100 text-xs font-bold text-gray-600 hover:bg-black hover:text-white transition-colors shrink-0 flex items-center justify-center"
                                    title={`Day ${item.day}`}
                                >
                                    {item.day}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6 md:space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100">
                        {destination.itinerary.map((item, i) => (
                            <ItineraryItem key={i} item={item} />
                        ))}
                    </div>
                </div>

                {/* Accommodation Section */}
                <div id="accommodation" className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-xl overflow-hidden scroll-mt-32">
                    <div className="mb-6 md:mb-8">
                        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 block">Luxury Stay</span>
                        <h2 className="text-2xl md:text-3xl font-serif text-gray-900">{destination.accommodation.name}</h2>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                            <MapPin size={14} /> {destination.accommodation.location}
                            <span className="mx-2">•</span>
                            <Star size={14} className="text-yellow-400 fill-current" /> {destination.accommodation.rating}
                        </div>
                    </div>

                    <div className="h-48 md:h-64 rounded-2xl overflow-hidden mb-6 md:mb-8 relative group">
                        <img src={destination.accommodation.image} alt={destination.accommodation.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white max-w-lg">
                            <p className="font-light text-sm md:text-base">{destination.accommodation.description}</p>
                        </div>
                    </div>

                    <div className="mb-6 md:mb-8">
                        <h3 className="font-bold text-gray-900 mb-4">Hotel Amenities</h3>
                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {destination.accommodation.amenities.map((amenity, i) => (
                                <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-gray-100 text-xs md:text-sm text-gray-600">
                                    {getIcon(amenity)}
                                    <span>{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900 mb-4">Select Room Type</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {destination.accommodation.roomTypes.map((room, i) => (
                                <div 
                                  key={i} 
                                  onClick={() => setSelectedRoom(room)}
                                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex gap-4 ${selectedRoom.name === room.name ? 'border-gray-900 bg-gray-50' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden shrink-0">
                                        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{room.name}</h4>
                                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{room.description}</p>
                                        <div className="mt-2 text-xs font-bold text-gray-900 bg-white inline-block px-2 py-1 rounded border border-gray-200">
                                            {room.price === "+$0" ? "Included" : `${room.price} upgrade`}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Travel Tips Section */}
                <div id="tips" className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-xl scroll-mt-32">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">Essential Travel Tips</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {/* Best Time */}
                        <div className="md:col-span-2 bg-blue-50 rounded-2xl p-6 flex items-start gap-4">
                            <div className="bg-white p-3 rounded-full text-blue-500 shadow-sm shrink-0">
                                <Sun size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-2">Best Time to Visit</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{destination.travelTips.bestTime}</p>
                            </div>
                        </div>

                        {/* Customs */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <HeartHandshake className="text-gray-400" size={20} />
                                <h3 className="font-bold text-gray-900">Local Customs</h3>
                            </div>
                            <ul className="space-y-3">
                                {destination.travelTips.customs.map((tip, i) => (
                                    <li key={i} className="flex gap-3 text-sm text-gray-600">
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mt-2 shrink-0" />
                                        <span>{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Packing */}
                        <div>
                             <div className="flex items-center gap-3 mb-4">
                                <Luggage className="text-gray-400" size={20} />
                                <h3 className="font-bold text-gray-900">Packing Essentials</h3>
                            </div>
                            <ul className="space-y-3">
                                {destination.travelTips.packing.map((tip, i) => (
                                    <li key={i} className="flex gap-3 text-sm text-gray-600">
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mt-2 shrink-0" />
                                        <span>{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

            </div>

            {/* Right Booking Card */}
            <div className="lg:w-1/3">
                <div id="booking-card" className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-2xl border border-gray-100 sticky top-28 transition-all">
                    {bookingState === 'success' ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-6"
                        >
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                                <Check size={40} />
                            </div>
                            <h3 className="text-2xl font-serif text-gray-900 mb-3">Request Received!</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-8">
                                We've received your booking request for <strong>{destination.name}</strong>. Our concierge team will review availability and contact you within 24 hours to finalize details.
                            </p>
                            <Button onClick={() => setBookingState('idle')} variant="outline" className="w-full border-gray-200 text-gray-900 hover:bg-gray-50" fullRounded>
                                Make Another Booking
                            </Button>
                        </motion.div>
                    ) : (
                        <>
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Starting from</p>
                                    <span className="text-4xl font-serif text-gray-900">{destination.price}</span>
                                    <span className="text-gray-400 text-sm"> / person</span>
                                </div>
                                <div className="text-right">
                                    <div className="flex text-yellow-400 text-sm mb-1">
                                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                    </div>
                                    <p className="text-xs text-gray-400">Best Price Guarantee</p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                {/* Date Picker */}
                                <div className={`bg-gray-50 rounded-2xl p-4 hover:bg-gray-100 transition-colors group ${(!startDate || !endDate) && bookingState === 'processing' ? 'ring-2 ring-red-100' : ''}`}>
                                    <div className="flex items-center gap-3 mb-2">
                                        <Calendar size={18} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                                        <span className="text-sm font-medium text-gray-900">Travel Dates</span>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="relative flex-1">
                                            <input 
                                                type="date" 
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                className="bg-transparent text-xs sm:text-sm text-gray-600 outline-none w-full cursor-pointer font-medium uppercase tracking-wide"
                                            />
                                        </div>
                                        <span className="text-gray-300">-</span>
                                        <div className="relative flex-1">
                                            <input 
                                                type="date" 
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                className="bg-transparent text-xs sm:text-sm text-gray-600 outline-none w-full cursor-pointer font-medium uppercase tracking-wide"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Travelers Counter */}
                                <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors group">
                                    <div className="flex items-center gap-3">
                                        <User size={18} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                                        <span className="text-sm font-medium text-gray-900">Travelers</span>
                                    </div>
                                    <div className="flex items-center gap-3 bg-white rounded-xl px-2 py-1 shadow-sm border border-gray-100">
                                        <button 
                                        onClick={() => setTravelers(Math.max(1, travelers - 1))}
                                        className="p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-black disabled:opacity-30"
                                        disabled={travelers <= 1}
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="text-sm font-bold w-4 text-center tabular-nums">{travelers}</span>
                                        <button 
                                        onClick={() => setTravelers(travelers + 1)}
                                        className="p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-black"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                                
                                {/* Selected Room Summary */}
                                <div className="bg-gray-50 rounded-2xl p-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm font-medium text-gray-900">Room Selection</span>
                                        <span className="text-xs text-gray-500">{selectedRoom.price}</span>
                                    </div>
                                    <p className="text-xs text-gray-500">{selectedRoom.name}</p>
                                </div>
                            </div>

                            {/* Price Calculation Summary */}
                            <div className="mb-6 space-y-2 py-4 border-t border-gray-50">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Base Package x {travelers}</span>
                                    <span>${(basePrice * travelers).toLocaleString()}</span>
                                </div>
                                {roomUpgradePrice > 0 && (
                                    <div className="flex justify-between text-sm text-gray-500">
                                        <span>Room Upgrade x {travelers}</span>
                                        <span>+${(roomUpgradePrice * travelers).toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-dashed border-gray-200 mt-2">
                                    <span>Total Est.</span>
                                    <span>${totalPrice.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Button 
                                    className="w-full h-14 text-lg" 
                                    fullRounded
                                    onClick={handleBook}
                                    disabled={bookingState === 'processing'}
                                >
                                    {bookingState === 'processing' ? 'Processing...' : 'Book Now'}
                                </Button>
                                <p className="text-center text-xs text-gray-400">No payment required today</p>
                            </div>

                            <hr className="my-6 border-gray-100" />

                            <div className="space-y-3">
                                <div className="flex items-start gap-3 text-sm text-gray-500">
                                    <Check size={16} className="text-green-500 mt-0.5" />
                                    <span>Free cancellation up to 48h before</span>
                                </div>
                                <div className="flex items-start gap-3 text-sm text-gray-500">
                                    <Check size={16} className="text-green-500 mt-0.5" />
                                    <span>Luxury concierge support 24/7</span>
                                </div>
                                <div className="flex items-start gap-3 text-sm text-gray-500">
                                    <Check size={16} className="text-green-500 mt-0.5" />
                                    <span>Private transfers included</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

         </div>
      </div>
      
      {/* Mobile Fixed Bottom Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 p-4 md:hidden z-50 flex justify-between items-center pb-8 safe-area-pb shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
         <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Total Est.</p>
            <div className="flex items-baseline gap-1">
                <span className="text-xl font-serif text-gray-900">${totalPrice.toLocaleString()}</span>
                {/* <span className="text-xs text-gray-400">/ person</span> */}
            </div>
         </div>
         <Button onClick={scrollToBooking} className="px-6 py-2 h-10 text-sm">
             Book Now
         </Button>
      </div>
    </motion.div>
  );
};