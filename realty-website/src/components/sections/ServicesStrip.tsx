'use client';

import { motion } from 'framer-motion';
import { Home, Key, Building2 } from 'lucide-react';

const services = [
  {
    id: 'buy',
    icon: Home,
    title: 'Buy',
    description: 'Find your dream home',
    href: '#buy',
  },
  {
    id: 'sell',
    icon: Key,
    title: 'Sell',
    description: 'Get the best price',
    href: '#sell',
  },
  {
    id: 'rent',
    icon: Building2,
    title: 'Rent',
    description: 'Discover rentals',
    href: '#rent',
  },
];

export default function ServicesStrip() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.a
              key={service.id}
              href={service.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
              className="service-category group"
            >
              {/* Icon */}
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <service.icon className="w-5 h-5 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {service.description}
                </p>
              </div>

              {/* Arrow */}
              <motion.div
                className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-amber-500 transition-colors"
              >
                <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
