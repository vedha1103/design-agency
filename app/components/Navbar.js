'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleHomeClick = (e) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }
  }

  const navLinks = ['Services', 'Portfolio', 'Contact']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-8 h-8 ${
              isScrolled 
                ? 'text-purple-600 dark:text-purple-400' 
                : 'text-purple-600 dark:text-white'
            }`} />
            <span className={`text-2xl font-bold ${
              isScrolled 
                ? 'text-gray-900 dark:text-white' 
                : 'text-gray-900 dark:text-white'
            }`}>
              Design Studio
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {/* Home button - scrolls to top */}
            <a
              href="#home"
              onClick={handleHomeClick}
              className={`font-medium transition-colors hover:text-purple-600 dark:hover:text-purple-400 ${
                isScrolled 
                  ? 'text-gray-700 dark:text-gray-300' 
                  : 'text-gray-800 dark:text-white/90 hover:text-purple-600 dark:hover:text-white'
              }`}
            >
              Home
            </a>
            
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`font-medium transition-colors hover:text-purple-600 dark:hover:text-purple-400 ${
                  isScrolled 
                    ? 'text-gray-700 dark:text-gray-300' 
                    : 'text-gray-800 dark:text-white/90 hover:text-purple-600 dark:hover:text-white'
                }`}
              >
                {link}
              </a>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <ThemeToggle />
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${
                  isScrolled 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-900 dark:text-white'
                }`} />
              ) : (
                <Menu className={`w-6 h-6 ${
                  isScrolled 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-900 dark:text-white'
                }`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl rounded-b-2xl p-6">
            <div className="flex flex-col gap-4">
              {/* Home button for mobile */}
              <a
                href="#home"
                onClick={handleHomeClick}
                className="text-gray-700 dark:text-gray-300 font-medium hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Home
              </a>
              
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-700 dark:text-gray-300 font-medium hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}