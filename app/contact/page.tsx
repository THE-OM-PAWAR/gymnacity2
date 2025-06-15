'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappNumber = '+1234567890'; // Replace with actual WhatsApp number
    const message = `Hi! I'm ${formData.name}.\n\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      subtitle: 'Call us anytime'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@gymnacity.com',
      subtitle: 'We reply within 24hrs'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: '123 Fitness Street, Gym City',
      subtitle: 'Come visit us'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: '24/7 Access',
      subtitle: 'Always open for members'
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
              <span className="text-caption text-white/50">GET IN TOUCH</span>
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
            </div>
            
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl text-white mb-8">
              LET'S START YOUR
              <br />
              <span className="text-red-gradient">FITNESS JOURNEY</span>
            </h1>
            
            <p className="text-body text-lg md:text-xl text-white/70 leading-relaxed">
              Ready to transform your life? Get in touch with us and let's make it happen together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Contact Info */}
            <motion.div
              className="space-y-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-heading text-3xl md:text-4xl text-white mb-8">
                  Get In Touch
                </h2>
                <p className="text-body text-white/60 leading-relaxed mb-12">
                  Have questions about our programs, membership, or facilities? 
                  We're here to help you every step of the way.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    className="group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center group-hover:bg-red-500/20 transition-colors duration-300">
                        <info.icon className="w-5 h-5 text-red-500" />
                      </div>
                      <div>
                        <h3 className="text-heading text-lg text-white mb-1">
                          {info.title}
                        </h3>
                        <p className="text-body text-white/80 mb-1">
                          {info.details}
                        </p>
                        <p className="text-caption text-white/50">
                          {info.subtitle}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* WhatsApp Contact Form */}
            <motion.div
              className="bg-zinc-950 border border-white/10 p-8 lg:p-10"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <MessageCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-heading text-2xl text-white">
                  Message us on WhatsApp
                </h3>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-caption text-white/70 mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-black/50 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:border-red-500 focus:outline-none transition-colors duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-caption text-white/70 mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-black/50 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:border-red-500 focus:outline-none transition-colors duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-caption text-white/70 mb-3">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full bg-black/50 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:border-red-500 focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Tell us about your fitness goals or any questions you have..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-4 font-medium text-sm tracking-wider uppercase hover:bg-green-600 transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  Send WhatsApp Message
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-caption text-white/50 text-center">
                  Or call us directly at{' '}
                  <a href="tel:+15551234567" className="text-red-500 hover:text-red-400 transition-colors duration-300">
                    +1 (555) 123-4567
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-zinc-950">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-heading text-3xl md:text-4xl text-white mb-4">
              Visit Our Gym
            </h2>
            <p className="text-body text-white/60">
              Located in the heart of the city with easy access and parking
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-800 h-96 rounded-lg flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center">
              <MapPin className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <p className="text-white/60">Interactive map would be integrated here</p>
              <p className="text-white/40 text-sm mt-2">123 Fitness Street, Gym City</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}