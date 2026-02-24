import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white container mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Image Grid */}
        <div className="relative h-[450px] lg:h-[600px] w-full">
          {/* Decorative composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 left-0 w-2/3 h-2/3 rounded-[2rem] overflow-hidden"
          >
            <img
              src="/assets/ClassicHorizonAbout.png"
              alt="Aerial Beach"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, y: 50 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute bottom-10 right-0 w-1/2 h-1/2 bg-white p-2 rounded-[2rem]"
          >
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
              <img
                src="/assets/ClassicHorizon.png"
                alt="Classic Horizon Logo"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />

              {/* Float Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg hover:bg-white transition-colors"
              >
                <h4 className="text-xs font-bold text-gray-900">
                  Bespoke Itineraries
                </h4>
                <p className="text-[10px] text-gray-500 mt-1 leading-tight">
                  Each Journey We Curate Is A Masterpiece, Crafted With Care.
                </p>
                <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                  <ArrowUpRight size={12} />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Small Boat Image Top Left floating */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
            className="absolute top-[10%] -left-4 w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden lg:block hover:rotate-6 transition-transform"
          >
            <img
              src="https://picsum.photos/seed/yacht/200/200"
              alt="Yacht"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6 md:space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-medium text-gray-900 leading-tight">
            Crafting Unforgettable <br /> Journeys Since 2012
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-md">
            At Luxury Travel Agency, we believe that travel should be an
            extraordinary experience, tailored to your unique desires and
            preferences. Since our inception in 2012, we have been dedicated to
            creating bespoke journeys that transcend the ordinary.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 md:pt-8">
            <div className="flex flex-col justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-5xl md:text-6xl font-serif font-light text-gray-900"
              >
                81%
              </motion.span>
              <span className="text-xs text-gray-500 mt-2">
                From concept to completion
              </span>
            </div>

            {/* Small Cards */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-50 p-3 rounded-2xl relative group hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className="h-20 rounded-xl overflow-hidden mb-3">
                <img
                  src="https://picsum.photos/seed/concierge/300/200"
                  alt="Concierge"
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <h4 className="text-xs font-bold text-gray-900">
                24/7 Concierge Service
              </h4>
              <div className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={12} />
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-50 p-3 rounded-2xl relative group hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className="h-20 rounded-xl overflow-hidden mb-3">
                <img
                  src="https://picsum.photos/seed/exclusive/300/200"
                  alt="Exclusive"
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <h4 className="text-xs font-bold text-gray-900 leading-tight">
                Access To Exclusive Experiences
              </h4>
              <div className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={12} />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
