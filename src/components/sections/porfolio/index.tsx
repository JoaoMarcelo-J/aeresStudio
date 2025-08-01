'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Play, ExternalLink, Heart, Eye, Share2, ArrowRight } from 'lucide-react';

const PortfolioSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);

  const portfolioItems = [
    {
      id: 1,
      title: "Casamento na Praia",
      category: "Eventos",
      description: "Filmagem aérea de um casamento deslumbrante na praia, capturando momentos únicos e paisagens espetaculares.",
      videoUrl: "https://www.youtube.com/embed/jTqP7deoQcw",
      stats: { views: "2.5K", likes: "180", shares: "45" }
    },
    {
      id: 2,
      title: "Show de Rock",
      category: "Eventos",
      description: "Cobertura aérea completa de um show de rock, mostrando a energia da multidão e a magnitude do evento.",
      videoUrl: "https://www.youtube.com/embed/S_dfq9rFWAE",
      stats: { views: "1.8K", likes: "120", shares: "32" }
    }
  ];

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        style={{ y, opacity }}
      >
        {/* Header Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Heart className="w-5 h-5 text-pink-400" />
            <span className="text-pink-400 font-semibold">Nosso Portfólio</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-pink-600 bg-clip-text text-transparent">
              Trabalhos
            </span>
            <br />
            <span className="text-white">que Inspiram</span>
          </motion.h2>

          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            Explore nossa coleção de filmagens aéreas que capturam momentos únicos e transformam visões em realidade. 
            Cada projeto é uma história contada através de lentes aéreas.
          </motion.p>
        </motion.div>
        
        {/* Portfolio Grid */}
        <div className="space-y-16">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredVideo(item.id)}
              onHoverEnd={() => setHoveredVideo(null)}
            >
              {/* Video Container */}
              <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                
                {/* Video Frame */}
                <div className="relative w-full h-full">
                  <iframe
                    src={item.videoUrl}
                    title={item.title}
                    className="w-full h-full rounded-3xl"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-3xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredVideo === item.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Play Button */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: hoveredVideo === item.id ? 1 : 0,
                    scale: hoveredVideo === item.id ? 1 : 0.8
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button
                    className="w-20 h-20 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Play className="w-8 h-8 text-white ml-1" />
                  </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div
                  className="absolute top-6 right-6 flex items-center gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ 
                    opacity: hoveredVideo === item.id ? 1 : 0,
                    x: hoveredVideo === item.id ? 0 : 20
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                    <Eye className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">{item.stats.views}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                    <Heart className="w-4 h-4 text-pink-400" />
                    <span className="text-white text-sm">{item.stats.likes}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                    <Share2 className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">{item.stats.shares}</span>
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.3 + 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1 mb-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.3 + 0.4 }}
                  viewport={{ once: true }}
                >
                  <span className="text-purple-400 text-sm font-medium">{item.category}</span>
                </motion.div>

                <motion.h3
                  className="text-3xl md:text-4xl font-bold text-white mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 + 0.5 }}
                  viewport={{ once: true }}
                >
                  {item.title}
                </motion.h3>

                <motion.p
                  className="text-lg text-gray-300 max-w-2xl mx-auto mb-6 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 + 0.6 }}
                  viewport={{ once: true }}
                >
                  {item.description}
                </motion.p>

                <motion.button
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 + 0.7 }}
                  viewport={{ once: true }}
                >
                  <ExternalLink className="w-5 h-5" />
                  Ver Projeto Completo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 text-lg font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Heart className="w-5 h-5" />
            Ver Mais Trabalhos
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default PortfolioSection;
