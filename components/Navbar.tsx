import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Instagram, Facebook, Twitter, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: 'home' | 'about' | 'services' | 'destinations' | 'contact') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine text color based on scroll state and current view
  // Home page has a dark hero image, so text is white until scrolled
  const isTransparent = !scrolled;
  const textColor = isTransparent ? 'text-white' : 'text-gray-900';
  const bgColor = scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent';

  const navLinks = [
    { label: 'Home', value: 'home' },
    { label: 'Destinations', value: 'destinations' },
    { label: 'Services', value: 'services' },
    { label: 'About', value: 'about' },
  ] as const;

  const handleNavClick = (view: typeof navLinks[number]['value'] | 'contact') => {
    onNavigate(view);
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgColor} py-4`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div 
            className={`flex items-center gap-2 cursor-pointer group ${textColor}`}
            onClick={() => handleNavClick('home')}
          >
            {/* Logo */}
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center transition-transform group-hover:rotate-12">
              <span className="font-serif font-bold text-lg leading-none">C</span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              Classic Horizon
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
             {navLinks.map((link) => (
               <button
                 key={link.value}
                 onClick={() => handleNavClick(link.value)}
                 className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor} ${currentView === link.value ? 'opacity-100 font-bold' : 'opacity-80'}`}
               >
                 {link.label}
               </button>
             ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button 
              className={`md:hidden flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition-colors ${textColor} ${scrolled ? 'hover:bg-gray-100' : ''}`}
              onClick={() => setIsMenuOpen(true)}
            >
              <span className="text-sm font-medium">MENU</span>
              <Menu size={20} />
            </button>

            {/* Desktop Get In Touch Button */}
            <button 
              className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 font-medium text-sm ${scrolled ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-white text-gray-900 hover:bg-gray-100'}`}
              onClick={() => handleNavClick('contact')}
            >
              <span>Get in Touch</span>
              <MessageSquare size={16} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-gray-900 text-white flex flex-col"
          >
             <div className="container mx-auto px-6 py-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="font-serif font-bold text-lg leading-none">C</span>
                   </div>
                   <span className="text-xl font-bold tracking-tight">Classic Horizon</span>
                </div>
                <button 
                   onClick={() => setIsMenuOpen(false)}
                   className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                   <X size={24} />
                </button>
             </div>

             <div className="flex-1 container mx-auto px-6 flex flex-col justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      {navLinks.map((link, idx) => (
                        <motion.button
                          key={link.value}
                          initial={{ x: -50, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * idx }}
                          onClick={() => handleNavClick(link.value)}
                          className="block text-5xl md:text-7xl font-serif hover:text-gray-300 transition-colors text-left"
                        >
                          {link.label}
                        </motion.button>
                      ))}
                      {/* Mobile Contact Link */}
                       <motion.button
                          initial={{ x: -50, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          onClick={() => handleNavClick('contact')}
                          className="block text-5xl md:text-7xl font-serif hover:text-gray-300 transition-colors text-left text-blue-200"
                        >
                          Get in Touch
                        </motion.button>
                   </div>
                   
                   <div className="flex flex-col justify-end space-y-8">
                       <div className="space-y-2">
                          <h4 className="text-sm text-gray-400 uppercase tracking-widest">Contact</h4>
                          <p className="text-xl">hello@classichorizon.com</p>
                          <p className="text-xl">+1 (555) 000-0000</p>
                       </div>
                       
                       <div className="space-y-2">
                          <h4 className="text-sm text-gray-400 uppercase tracking-widest">Follow Us</h4>
                          <div className="flex gap-4">
                             <Instagram className="cursor-pointer hover:text-gray-300" />
                             <Facebook className="cursor-pointer hover:text-gray-300" />
                             <Twitter className="cursor-pointer hover:text-gray-300" />
                          </div>
                       </div>
                   </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};