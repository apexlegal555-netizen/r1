'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Home, DollarSign, ArrowRight } from 'lucide-react';
import { useState, useRef } from 'react';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const count = useAnimatedCounter(value, 2000, true);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function HeroSection() {
  const [searchType, setSearchType] = useState<'buy' | 'rent'>('buy');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-27bfef402399?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
      </div>

      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ opacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-transparent to-orange-500/20" />
      </motion.div>

      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden gpu-accelerated"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl gpu-accelerated"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 80, 0],
            y: [0, 50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl gpu-accelerated"
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -80, 0],
            y: [0, -50, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-full blur-3xl gpu-accelerated"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          {/* Badge with glow effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/30 mb-8 shadow-lg shadow-amber-500/20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Home className="w-4 h-4 text-amber-400" />
            </motion.div>
            <span className="text-white/95 text-sm font-semibold tracking-wide">
              #1 Real Estate Platform
            </span>
          </motion.div>

          {/* Main heading with gradient text */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white mb-2 leading-tight tracking-tight"
          >
            Find What
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 drop-shadow-2xl">
              Moves You
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-white/80 text-base sm:text-lg mb-6 font-medium"
          >
            Expert agents. Real guidance.
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Discover an exclusive collection of premium properties. Your journey to finding the perfect place starts here.
          </motion.p>

          {/* Search box with advanced styling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-white/30 shadow-2xl shadow-black/50">
              {/* Buy/Rent toggle with sliding indicator */}
              <div className="relative flex gap-2 mb-5 p-1.5 bg-black/30 rounded-2xl max-w-xs mx-auto">
                <motion.div
                  className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl shadow-lg"
                  initial={{ x: 0 }}
                  animate={{ x: searchType === 'buy' ? 0 : '100%' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
                <button
                  onClick={() => setSearchType('buy')}
                  className={`flex-1 relative z-10 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                    searchType === 'buy' ? 'text-white' : 'text-white/60 hover:text-white/80'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setSearchType('rent')}
                  className={`flex-1 relative z-10 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                    searchType === 'rent' ? 'text-white' : 'text-white/60 hover:text-white/80'
                  }`}
                >
                  Rent
                </button>
              </div>

              {/* Search inputs grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <motion.div
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center group-focus-within:scale-110 transition-transform">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Location"
                    className="w-full pl-14 pr-4 py-4 bg-white/95 rounded-2xl text-gray-800 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all shadow-lg"
                  />
                </motion.div>
                <motion.div
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center group-focus-within:scale-110 transition-transform">
                    <Home className="w-5 h-5 text-amber-400" />
                  </div>
                  <select className="w-full pl-14 pr-4 py-4 bg-white/95 rounded-2xl text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all appearance-none cursor-pointer shadow-lg">
                    <option>Property Type</option>
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Condo</option>
                    <option>Villa</option>
                    <option>Townhouse</option>
                  </select>
                </motion.div>
                <motion.div
                  className="relative group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center group-focus-within:scale-110 transition-transform">
                    <DollarSign className="w-5 h-5 text-amber-400" />
                  </div>
                  <select className="w-full pl-14 pr-4 py-4 bg-white/95 rounded-2xl text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all appearance-none cursor-pointer shadow-lg">
                    <option>Price Range</option>
                    <option>$100k - $300k</option>
                    <option>$300k - $500k</option>
                    <option>$500k - $1M</option>
                    <option>$1M+</option>
                  </select>
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(245, 158, 11, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2.5 px-6 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/30 transition-all duration-300 relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                  <Search className="w-5 h-5" />
                  <span>Search</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Stats with animated counters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-20 max-w-4xl mx-auto"
          >
            {[
              { value: 2500, suffix: '+', label: 'Properties Listed' },
              { value: 1200, suffix: '+', label: 'Happy Clients' },
              { value: 50, suffix: '+', label: 'Cities Covered' },
              { value: 15, suffix: '+', label: 'Years Experience' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="text-center p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 group gpu-accelerated"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.6 + index * 0.1, type: 'spring' }}
                  className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-orange-500 mb-2 group-hover:scale-110 transition-transform"
                >
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </motion.div>
                <div className="text-gray-300 text-sm sm:text-base font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator with animation */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-7 h-12 border-2 border-white/40 rounded-full flex justify-center pt-3 backdrop-blur-sm bg-white/5"
        >
          <motion.div 
            className="w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white/60 text-xs mt-3 text-center font-medium tracking-wider"
        >
          SCROLL TO EXPLORE
        </motion.p>
      </motion.div>
    </section>
  );
}
