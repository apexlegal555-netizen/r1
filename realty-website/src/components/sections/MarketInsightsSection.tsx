'use client';

import { motion } from 'framer-motion';
import { TrendingUp, FileText, ArrowRight, Calendar, BarChart3 } from 'lucide-react';

const marketReports = [
  {
    id: 1,
    title: 'January 2026 NYC Market Update',
    category: 'Market Report',
    date: 'Jan 2026',
    excerpt: 'Median home prices rise 4.2% year-over-year. Inventory remains tight in Manhattan while Brooklyn sees increased activity.',
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Q4 2025 Investment Trends',
    category: 'Analysis',
    date: 'Dec 2025',
    excerpt: 'Commercial real estate shows signs of recovery. Multi-family properties lead investment volume.',
    icon: BarChart3,
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 3,
    title: '2026 Housing Forecast',
    category: 'Forecast',
    date: 'Jan 2026',
    excerpt: 'Expert predictions for the year ahead. Interest rates, inventory, and buyer trends analyzed.',
    icon: FileText,
    color: 'from-green-500 to-emerald-500',
  },
];

export default function MarketInsightsSection() {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-gray-700 text-sm font-semibold mb-4 border border-gray-200"
          >
            <Calendar className="w-4 h-4 text-amber-500" />
            Market Insights
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Stay Informed with
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600"> Expert Analysis</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get the latest market reports, trends, and insights from our team of real estate experts.
          </p>
        </motion.div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
          {marketReports.map((report, index) => (
            <motion.a
              key={report.id}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="market-insight-card group bg-white"
            >
              {/* Icon */}
              <div className={`w-12 h-12 bg-gradient-to-br ${report.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <report.icon className="w-6 h-6 text-white" />
              </div>

              {/* Category Badge */}
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full mb-3">
                {report.category}
              </span>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                {report.title}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {report.excerpt}
              </p>

              {/* Date and Arrow */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">{report.date}</span>
                <motion.div
                  className="w-8 h-8 bg-amber-50 rounded-full flex items-center justify-center group-hover:bg-amber-500 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-amber-500 group-hover:text-white transition-colors" />
                </motion.div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-center"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
          >
            <span>View All Reports</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
