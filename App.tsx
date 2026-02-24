import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Destinations } from './components/Destinations';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { DestinationDetail } from './components/DestinationDetail';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { AllDestinationsPage } from './components/AllDestinationsPage';
import { ContactPage } from './components/ContactPage';
import { destinations, DestinationData } from './data';

type ViewState = 'home' | 'detail' | 'about' | 'services' | 'destinations' | 'all-destinations' | 'contact';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedDestination, setSelectedDestination] = useState<DestinationData | null>(null);
  
  // Search State
  const [searchCriteria, setSearchCriteria] = useState<{ destination: string; experience: string } | null>(null);

  const handleDestinationSelect = (destination: DestinationData) => {
    setSelectedDestination(destination);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (criteria: { destination: string; experience: string }) => {
    // If a specific destination is selected (exact match), go directly to details
    const matchedDestination = destinations.find(d => d.name === criteria.destination);
    
    if (matchedDestination) {
        setSelectedDestination(matchedDestination);
        setCurrentView('detail');
    } else {
        // Otherwise use the filter logic on the All Destinations page
        setSearchCriteria(criteria);
        setCurrentView('all-destinations');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: ViewState) => {
    // Clear search criteria when navigating via navbar to "destinations" to show all
    if (view === 'destinations') {
        setSearchCriteria(null);
        setCurrentView('all-destinations');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        setCurrentView(view);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderContent = () => {
    switch (currentView) {
        case 'detail':
            return selectedDestination ? (
                <DestinationDetail 
                    destination={selectedDestination} 
                    onBack={() => handleNavigate('all-destinations')} 
                />
            ) : null;
        case 'about':
            return <AboutPage />;
        case 'services':
            return <ServicesPage />;
        case 'all-destinations':
            return <AllDestinationsPage 
                onSelect={handleDestinationSelect} 
                searchCriteria={searchCriteria}
            />;
        case 'contact':
            return <ContactPage />;
        case 'home':
        default:
            return (
                <motion.div
                    key="home"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Hero 
                        onExploreClick={() => handleNavigate('destinations')} 
                        onSearch={handleSearch}
                    />
                    <About />
                    <Destinations 
                      onSelect={handleDestinationSelect} 
                      onViewAll={() => handleNavigate('destinations')}
                    />
                    <Services />
                    <Testimonials />
                    <CTA />
                </motion.div>
            );
    }
  };

  return (
    <main className="bg-surface min-h-screen w-full overflow-x-hidden font-sans selection:bg-black selection:text-white">
      <Navbar currentView={currentView === 'all-destinations' ? 'destinations' : currentView} onNavigate={handleNavigate} />
      
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>
      
      <Footer />
    </main>
  );
}

export default App;