'use client'

import { 
  Palette, 
  Code2, 
  PenTool, 
  Megaphone,
  Zap,
  ArrowRight
} from 'lucide-react'
import Image from 'next/image'

const services = [
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Creating intuitive and beautiful user interfaces that deliver exceptional user experiences.',
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-50 to-purple-50',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-500',
    // Use placeholder images that work
    image: 'https://img.magnific.com/free-vector/gradient-style-ui-ux-background_52683-69621.jpg?semt=ais_hybrid&w=740&q=80',
    imageAlt: 'UI/UX Design Services'
  },
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Building fast, responsive, and scalable web applications using cutting-edge technologies.',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    image: 'https://t4.ftcdn.net/jpg/02/83/46/33/360_F_283463385_mfnrx6RPU3BqObhVuVjYZjeZ5pegE7xq.jpg',
    imageAlt: 'Web Development Services'
  },
  {
    icon: PenTool,
    title: 'Branding',
    description: 'Developing distinctive brand identities that tell your story and connect with your audience.',
    gradient: 'from-orange-500 to-red-500',
    bgGradient: 'from-orange-50 to-red-50',
    iconBg: 'bg-gradient-to-br from-orange-500 to-red-500',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/8/337959458/UY/FT/EJ/127432672/personal-branding-service.png',
    imageAlt: 'Branding Services'
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Strategic marketing campaigns that drive engagement, conversions, and business growth.',
    gradient: 'from-green-500 to-emerald-500',
    bgGradient: 'from-green-50 to-emerald-50',
    iconBg: 'bg-gradient-to-br from-green-500 to-emerald-500',
    image: 'https://wallpapers.com/images/hd/digital-marketing-pictures-dkw3wdxezqeojak6.jpg',
    imageAlt: 'Digital Marketing Services'
  }
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-full text-purple-600 dark:text-purple-400 text-sm font-medium mb-4 border border-purple-500/10">
            <Zap className="w-4 h-4" />
            What We Do
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            We offer comprehensive design and development solutions to help your business thrive in the digital landscape.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div 
                key={index}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-500"
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized={service.image.startsWith('http')}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-60`}></div>
                  <div className="absolute bottom-4 left-4">
                    <div className={`w-12 h-12 rounded-2xl ${service.iconBg} flex items-center justify-center text-white shadow-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6 relative">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{service.description}</p>
                  
                  <div className="mt-6 flex items-center text-purple-600 dark:text-purple-400 font-medium group-hover:translate-x-2 transition-all duration-300">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}