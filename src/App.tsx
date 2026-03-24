/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Coffee, ChevronRight, MapPin, Instagram, Menu as MenuIcon } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal text-alabaster selection:bg-sand selection:text-charcoal">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference">
        <div className="text-2xl font-serif tracking-widest uppercase">Xana Qawa</div>
        <div className="hidden md:flex space-x-8 text-sm tracking-widest uppercase">
          <a href="#menu" className="hover:text-sand transition-colors">Menu</a>
          <a href="#experience" className="hover:text-sand transition-colors">Experience</a>
          <a href="#visit" className="hover:text-sand transition-colors">Visit</a>
        </div>
        <button className="md:hidden">
          <MenuIcon className="w-6 h-6" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-charcoal/40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop" 
            alt="Pour over coffee brewing process" 
            className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sand tracking-[0.3em] text-sm uppercase mb-6"
          >
            The House of Coffee
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight mb-8"
          >
            Welcome to the <br/><span className="italic text-sand-light">House of Flavor.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button className="group flex items-center space-x-4 mx-auto border border-sand/50 hover:border-sand px-8 py-4 rounded-full transition-all duration-300 hover:bg-sand hover:text-charcoal">
              <span className="tracking-widest uppercase text-xs font-medium">Order Ahead</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Digital Menu Preview */}
      <section id="menu" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Curated Offerings</h2>
            <p className="text-slate max-w-md font-light">A meticulous selection of global blends and signature creations, crafted for the discerning palate.</p>
          </div>
          <button className="hidden md:flex items-center space-x-2 text-sand hover:text-sand-light transition-colors uppercase tracking-widest text-xs mt-8 md:mt-0">
            <span>View Full Menu</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Signature Drinks", desc: "Bespoke creations unique to the House.", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1000&auto=format&fit=crop" },
            { title: "Global Blends", desc: "Single-origin roasts from master cultivators.", img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1000&auto=format&fit=crop" },
            { title: "Artisan Pastries", desc: "Delicate pairings baked fresh each dawn.", img: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=1000&auto=format&fit=crop" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden aspect-[3/4] mb-6">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-serif mb-2">{item.title}</h3>
              <p className="text-slate text-sm font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Xana Experience */}
      <section id="experience" className="py-32 bg-charcoal-muted">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="aspect-square overflow-hidden rounded-t-full">
              <img 
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2000&auto=format&fit=crop" 
                alt="Xana Qawa Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <p className="text-sand tracking-[0.2em] text-xs uppercase mb-4">The Sanctuary</p>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">More than a café.<br/><span className="italic text-slate">A digital home.</span></h2>
            <p className="text-slate font-light leading-relaxed mb-8 max-w-lg">
              At Xana Qawa, we believe coffee is an intimate ritual. Our space is designed to be your sanctuary—a seamless blend of minimalist luxury and deep-rooted expertise. Whether you're seeking a moment of quiet reflection or a space to connect, you are always welcome in the House.
            </p>
            <button className="border-b border-sand pb-1 text-sm tracking-widest uppercase hover:text-sand transition-colors">
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Social & Community */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <Instagram className="w-8 h-8 mx-auto mb-6 text-sand" />
        <h2 className="text-3xl md:text-4xl font-serif mb-4">Join the House</h2>
        <p className="text-slate font-light mb-16">Tag @XanaQawa to share your sanctuary moments.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square bg-charcoal-muted overflow-hidden group cursor-pointer relative">
              <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-alabaster" />
              </div>
              <img 
                src={`https://images.unsplash.com/photo-1495474472201-4289d2c5c10c?q=80&w=500&auto=format&fit=crop&sig=${i}`} 
                alt="Community post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal-muted py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
          <div className="text-xl font-serif tracking-widest uppercase mb-6 md:mb-0">Xana Qawa</div>
          <div className="flex space-x-8 text-xs tracking-widest uppercase text-slate">
            <a href="#" className="hover:text-sand transition-colors">Instagram</a>
            <a href="#" className="hover:text-sand transition-colors">Reservations</a>
            <a href="#" className="hover:text-sand transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
