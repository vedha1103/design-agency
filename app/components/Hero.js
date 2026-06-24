'use client'

import { ArrowRight, Sparkles, TrendingUp, Award } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-purple-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 transition-colors duration-300">
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50 dark:opacity-20"></div>

      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full text-purple-600 dark:text-purple-300 text-sm font-medium backdrop-blur-sm border border-purple-500/20">
              <Sparkles className="w-4 h-4 mr-2" />
              Award-winning design agency
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-gray-900 dark:text-white">Crafting digital</span>
              <span className="block bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                experiences
              </span>
              <span className="text-gray-900 dark:text-white">that inspire</span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">
              We combine creativity with strategy to build meaningful digital 
              solutions that help brands connect, engage, and grow.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={(e) => scrollToSection(e, 'contact')}
                className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={(e) => scrollToSection(e, 'portfolio')}
                className="px-8 py-4 border-2 border-purple-400/30 dark:border-purple-400/30 text-gray-700 dark:text-white rounded-lg font-semibold hover:bg-purple-500/10 hover:border-purple-400 transition-all backdrop-blur-sm cursor-pointer"
              >
                View Work
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">500+</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Projects Delivered</p>
                </div>
              </div>
              <div className="w-px h-12 bg-purple-500/30"></div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">98%</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right side with image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-3xl rotate-6 blur-xl opacity-50 animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100/90 to-white/90 dark:from-slate-800/90 dark:to-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 flex items-center justify-center border border-purple-500/20">
                <div className="w-full h-full relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://img.magnific.com/free-photo/work-desk-computer-neon-lit-home_482257-76476.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="Design Studio Team"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent"></div>
                  
                  {/* Brand overlay */}
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <div className="inline-block bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">🎨 Design Studio</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}