'use client';

import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Heart, Maximize2, Eye } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface Property {
  id: number;
  title: string;
  address: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  images?: string[];
  badge?: string;
  type: string;
  description?: string;
  features?: string[];
  yearBuilt?: number;
  parking?: number;
}

interface PropertyCardProps {
  property: any;
  index: number;
  onViewDetails?: (property: any) => void;
}

export default function PropertyCard({ property, index, onViewDetails }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -12, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 border border-gray-100"
    >
      {/* Image container with overlay effects */}
      <div className="relative h-72 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ y: isHovered ? 0 : 0 }}
        >
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        {/* Parallax overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Video play button overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-6 h-6 text-amber-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.button>
        </motion.div>
        
        {/* Badge with pulse animation */}
        {property.badge && (
          <motion.div 
            className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg shadow-amber-500/40"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {property.badge}
          </motion.div>
        )}

        {/* Like button with scale animation */}
        <motion.button
          onClick={() => setIsLiked(!isLiked)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-4 right-4 w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl z-10"
        >
          <motion.div
            animate={{ rotate: isLiked ? 360 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <Heart
              className={`w-5 h-5 transition-all duration-300 ${
                isLiked ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-600'
              }`}
            />
          </motion.div>
        </motion.button>

        {/* Property type badge */}
        <motion.div 
          className="absolute bottom-4 left-4 px-4 py-2 bg-black/70 backdrop-blur-md text-white text-xs font-bold rounded-xl capitalize flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <Maximize2 className="w-3.5 h-3.5" />
          {property.type}
        </motion.div>

        {/* Image gallery indicator */}
        <motion.div
          className="absolute top-4 right-16 px-3 py-1.5 bg-black/70 backdrop-blur-md text-white text-xs font-medium rounded-full flex items-center gap-1.5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>View Gallery</span>
        </motion.div>

        {/* Quick action buttons on hover */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          className="absolute bottom-4 right-4 flex gap-2"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-amber-500 hover:text-white transition-colors"
          >
            <MapPin className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-amber-500 hover:text-white transition-colors"
          >
            <Square className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>

      {/* Content with gradient border on hover */}
      <div className="relative p-6 bg-white">
        {/* Animated border gradient */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #f59e0b20, #ea580c20)',
          }}
        />
        
        <div className="relative">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-600 group-hover:to-orange-600 transition-all duration-300">
              {property.title}
            </h3>
          </div>

          <motion.div 
            className="flex items-center gap-2 text-gray-500 mb-4"
            whileHover={{ x: 5 }}
          >
            <MapPin className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium">{property.address}</span>
          </motion.div>

          {/* Features with icon animations */}
          <div className="flex items-center gap-3 mb-5 pb-5 border-b border-gray-100">
            <motion.div 
              className="flex items-center gap-2 flex-1"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl flex items-center justify-center group-hover:from-amber-500 group-hover:to-orange-500 transition-all duration-300">
                <Bed className="w-4 h-4 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-semibold text-gray-700">{property.beds} Beds</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 flex-1"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl flex items-center justify-center group-hover:from-amber-500 group-hover:to-orange-500 transition-all duration-300">
                <Bath className="w-4 h-4 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-semibold text-gray-700">{property.baths} Baths</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 flex-1"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl flex items-center justify-center group-hover:from-amber-500 group-hover:to-orange-500 transition-all duration-300">
                <Square className="w-4 h-4 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-semibold text-gray-700">{property.sqft.toLocaleString()}</span>
            </motion.div>
          </div>

          {/* Price and CTA with staggered animation */}
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                {property.price}
              </span>
            </motion.div>
            <motion.button
              onClick={() => onViewDetails?.(property)}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(245, 158, 11, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300 relative overflow-hidden group/btn flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span className="relative z-10">View Details</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
