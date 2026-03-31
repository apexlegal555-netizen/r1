'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Filter, Grid, List } from 'lucide-react';
import { useState } from 'react';
import PropertyCard from './PropertyCard';
import PropertyModal from '../shared/PropertyModal';

const properties = [
  {
    id: 1,
    title: 'Modern Luxury Villa',
    address: 'Beverly Hills, California',
    price: '$2,450,000',
    beds: 5,
    baths: 4,
    sqft: 4200,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde6090e421?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
    images: [
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
    ],
    badge: 'Featured',
    type: 'villa' as const,
    description: 'Stunning modern villa featuring an open floor plan, gourmet kitchen with top-of-the-line appliances, spa-like master suite, and a resort-style backyard with pool and outdoor kitchen. Smart home technology throughout.',
    features: ['Swimming Pool', 'Smart Home', 'Wine Cellar', 'Home Theater', 'Gym', '3-Car Garage'],
    yearBuilt: 2022,
    parking: 3,
  },
  {
    id: 2,
    title: 'Contemporary Family Home',
    address: 'Austin, Texas',
    price: '$875,000',
    beds: 4,
    baths: 3,
    sqft: 2800,
    image: 'https://images.unsplash.com/photo-1600596542815-27bfef402399?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    ],
    badge: 'New',
    type: 'house' as const,
    description: 'Beautiful contemporary home in a family-friendly neighborhood. Features include hardwood floors, updated kitchen, spacious bedrooms, and a large backyard perfect for entertaining.',
    features: ['Hardwood Floors', 'Updated Kitchen', 'Large Yard', 'Fireplace', 'Central AC'],
    yearBuilt: 2018,
    parking: 2,
  },
  {
    id: 3,
    title: 'Urban Penthouse Suite',
    address: 'Manhattan, New York',
    price: '$3,200,000',
    beds: 3,
    baths: 3,
    sqft: 2200,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80',
    images: [
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
    ],
    type: 'apartment' as const,
    description: 'Luxurious penthouse with breathtaking city views. Floor-to-ceiling windows, chef\'s kitchen, master suite with spa bath, and private terrace. Building amenities include concierge, gym, and rooftop pool.',
    features: ['City Views', 'Private Terrace', 'Concierge', 'Gym', 'Rooftop Pool', 'Doorman'],
    yearBuilt: 2020,
    parking: 1,
  },
  {
    id: 4,
    title: 'Seaside Retreat',
    address: 'Miami Beach, Florida',
    price: '$1,890,000',
    beds: 4,
    baths: 4,
    sqft: 3500,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde6090e421?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
      'https://images.unsplash.com/photo-1600596542815-27bfef402399?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    ],
    badge: 'Hot',
    type: 'villa' as const,
    description: 'Spectacular beachfront villa with direct ocean access. Open living spaces, impact windows, summer kitchen, infinity pool, and private dock. The ultimate in luxury coastal living.',
    features: ['Ocean Front', 'Private Dock', 'Infinity Pool', 'Summer Kitchen', 'Impact Windows'],
    yearBuilt: 2021,
    parking: 2,
  },
  {
    id: 5,
    title: 'Mountain View Estate',
    address: 'Denver, Colorado',
    price: '$1,250,000',
    beds: 5,
    baths: 4,
    sqft: 3800,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80',
    ],
    type: 'house' as const,
    description: 'Magnificent estate with panoramic mountain views. Gourmet kitchen, main floor master, finished basement with wet bar, and expansive deck for outdoor living and entertaining.',
    features: ['Mountain Views', 'Finished Basement', 'Wet Bar', 'Large Deck', 'Main Floor Master'],
    yearBuilt: 2019,
    parking: 3,
  },
  {
    id: 6,
    title: 'Downtown Luxury Condo',
    address: 'Seattle, Washington',
    price: '$725,000',
    beds: 2,
    baths: 2,
    sqft: 1400,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    images: [
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    ],
    type: 'condo' as const,
    description: 'Sophisticated urban condo in the heart of downtown. Modern finishes, chef\'s kitchen, in-unit laundry, and building amenities including fitness center and resident lounge.',
    features: ['Downtown Location', 'Fitness Center', 'Resident Lounge', 'In-Unit Laundry', 'Modern Finishes'],
    yearBuilt: 2017,
    parking: 1,
  },
];

const filterOptions = ['All', 'House', 'Apartment', 'Villa', 'Condo'];

export default function PropertyListings() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (property: typeof properties[0]) => {
    setSelectedProperty({
      ...property,
      images: property.images || [],
      description: property.description || '',
      features: property.features || [],
      yearBuilt: property.yearBuilt || 2020,
      parking: property.parking || 1,
    });
    setIsModalOpen(true);
  };

  const filteredProperties = activeFilter === 'All' 
    ? properties 
    : properties.filter(p => p.type.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="properties" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with animations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 rounded-full text-sm font-bold mb-6 border border-amber-200 shadow-sm"
          >
            <Grid className="w-4 h-4" />
            Featured Properties
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Explore Our Latest
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-[length:200%_auto] animate-gradient"> Listings</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover handpicked properties that match your lifestyle. From modern apartments to luxury villas, find your perfect home.
          </p>
        </motion.div>

        {/* Filter buttons with sliding indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filterOptions.map((filter, index) => (
            <motion.button
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Property Grid with staggered animation */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          <AnimatePresence>
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <PropertyCard
                  property={property as any}
                  index={index}
                  onViewDetails={handleViewDetails}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button with advanced animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/40 transition-all duration-300 overflow-hidden"
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.7 }}
            />
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10">View All Properties</span>
            <ArrowRight className="relative z-10 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
          </motion.button>
          
          {/* Additional info */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 text-gray-500 text-sm font-medium"
          >
            Showing {filteredProperties.length} of {properties.length} properties
          </motion.p>
        </motion.div>
      </div>

      {/* Property Detail Modal */}
      <PropertyModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
