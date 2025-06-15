'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function GallerySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'equipment', label: 'Equipment' },
    { id: 'classes', label: 'Classes' },
    { id: 'facilities', label: 'Facilities' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'equipment',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
      title: 'Modern Equipment',
      description: 'State-of-the-art fitness machines'
    },
    {
      id: 2,
      category: 'classes',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop',
      title: 'Group Training',
      description: 'High-energy group workouts'
    },
    {
      id: 3,
      category: 'facilities',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format&fit=crop',
      title: 'Spacious Interior',
      description: 'Open and airy workout spaces'
    },
    {
      id: 4,
      category: 'equipment',
      type: 'video',
      src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop',
      title: 'Cardio Zone',
      description: 'Premium cardio equipment'
    },
    {
      id: 5,
      category: 'classes',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop',
      title: 'Personal Training',
      description: 'One-on-one coaching sessions'
    },
    {
      id: 6,
      category: 'facilities',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1000&auto=format&fit=crop',
      title: 'Locker Rooms',
      description: 'Clean and modern facilities'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section ref={sectionRef} className="py-20 bg-zinc-950" id="gallery">
      <div className="container-custom">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                <span className="text-caption text-white/50">OUR SPACE</span>
                <div className="w-1 h-1 bg-red-500 rounded-full"></div>
              </div>
              <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
                GALLERY
              </h2>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 text-sm font-medium uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-red-500 text-white'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                layout
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900 border border-white/5 hover:border-red-500/20 transition-all duration-500">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500"></div>
                  
                  {/* Video Play Button */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-500/80 rounded-full flex items-center justify-center group-hover:bg-red-500 transition-colors duration-300">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="text-heading text-lg text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-caption text-white/60">
                          {item.description}
                        </p>
                      </div>
                      
                      <div className="w-8 h-8 border border-red-500/30 rounded-full flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-500/10 transition-all duration-300">
                        <ArrowRight size={14} className="text-white/70" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-16">
            <button className="bg-red-500 text-white px-8 py-4 font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10">View More</span>
              <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}