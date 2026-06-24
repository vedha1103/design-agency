'use client'

import { useState } from 'react'
import { ExternalLink, Eye, Sparkles, ArrowRight } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    title: 'EcoLife App',
    category: 'UI/UX Design',
    gradient: 'from-blue-600 to-cyan-600',
    emoji: '🌱',
    stats: '12K Downloads',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    imageAlt: 'EcoLife App Project'
  },
  {
    title: 'FinTech Dashboard',
    category: 'Web Development',
    gradient: 'from-purple-600 to-pink-600',
    emoji: '💰',
    stats: '8.5K Users',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    imageAlt: 'FinTech Dashboard Project'
  },
  {
    title: 'Luxury Brand',
    category: 'Branding',
    gradient: 'from-amber-600 to-orange-600',
    emoji: '👑',
    stats: 'Featured',
    image: 'https://graphicsfamily.com/wp-content/uploads/edd/2022/01/Luxury-Brand-Logo-scaled.jpg',
    imageAlt: 'Luxury Brand Project'
  },
  {
    title: 'Social Media Campaign',
    category: 'Digital Marketing',
    gradient: 'from-emerald-600 to-green-600',
    emoji: '📱',
    stats: '2M Reach',
    image: 'https://png.pngtree.com/thumb_back/fh260/background/20230716/pngtree-illustration-of-social-media-and-digital-marketing-hands-holding-tablet-with-image_3879893.jpg',
    imageAlt: 'Social Media Campaign'
  },
  {
    title: 'E-commerce Platform',
    category: 'Web Development',
    gradient: 'from-rose-600 to-red-600',
    emoji: '🛍️',
    stats: '500+ Sales',
    image: 'https://www.iqnection.com/wp-content/uploads/2020/11/Selecting-ECommerce-Platform-2.jpg',
    imageAlt: 'E-commerce Platform'
  },
  {
    title: 'Mobile Banking App',
    category: 'UI/UX Design',
    gradient: 'from-indigo-600 to-purple-600',
    emoji: '🏦',
    stats: '4.8 Rating',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    imageAlt: 'Mobile Banking App'
  }
]

export default function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-purple-400 text-sm font-medium mb-4 backdrop-blur-sm border border-purple-500/20">
            <Sparkles className="w-4 h-4" />
            Our Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Portfolio</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent ml-3">Showcase</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Explore a selection of our recent work across different industries and disciplines.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  unoptimized={project.image.startsWith('http')}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`}></div>
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                  {project.stats}
                </div>
              </div>
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent transition-all duration-500 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="transform transition-all duration-500 translate-y-6 group-hover:translate-y-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-purple-400 font-medium">{project.category}</span>
                      <div className="flex gap-2">
                        <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                          <ExternalLink className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                    <a 
                      href="#contact" 
                      className="group/btn inline-block px-6 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105"
                    >
                      View Project
                      <ArrowRight className="w-4 h-4 inline-block ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}