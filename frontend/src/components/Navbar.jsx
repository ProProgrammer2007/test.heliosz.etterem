import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className={`font-bold text-xl transition-colors ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}>
              Héliosz
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('menu')}
              className={`font-medium transition-colors hover:text-amber-500 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Menü
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className={`font-medium transition-colors hover:text-amber-500 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Rólunk
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className={`font-medium transition-colors hover:text-amber-500 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Galéria
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`font-medium transition-colors hover:text-amber-500 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Kapcsolat
            </button>
            <Button 
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
              onClick={() => window.open('tel:+36301234567')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Hívás
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            <button 
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-500 font-medium"
            >
              Menü
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-500 font-medium"
            >
              Rólunk
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-500 font-medium"
            >
              Galéria
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-500 font-medium"
            >
              Kapcsolat
            </button>
            <Button 
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
              onClick={() => window.open('tel:+36301234567')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Hívás most
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
