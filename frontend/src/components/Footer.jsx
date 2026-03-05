import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { restaurantInfo } from '../data/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="font-bold text-xl">Héliosz</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Friss, gyors és ellenállhatatlan street food Balatonmáriafürdőn. 
              Látogass el hozzánk és élvezd ételeinket!
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-amber-400">Elérhetőség</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                <p className="text-gray-400 text-sm">
                  {restaurantInfo.address.street}<br />
                  {restaurantInfo.address.city}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href={`tel:${restaurantInfo.phone}`} className="text-gray-400 text-sm hover:text-amber-400 transition-colors">
                  {restaurantInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href="mailto:info@heliosz.hu" className="text-gray-400 text-sm hover:text-amber-400 transition-colors">
                  info@heliosz.hu
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-amber-400">Nyitvatartás</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <p className="text-gray-400 mb-2">Hétfő - Vasárnap</p>
                  <p className="text-white font-semibold">Zárás: 22:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-amber-400">Gyors Linkek</h3>
            <div className="space-y-3">
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 text-sm hover:text-amber-400 transition-colors"
              >
                Menü
              </button>
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 text-sm hover:text-amber-400 transition-colors"
              >
                Rólunk
              </button>
              <button 
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 text-sm hover:text-amber-400 transition-colors"
              >
                Galéria
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-gray-400 text-sm hover:text-amber-400 transition-colors"
              >
                Kapcsolat
              </button>
              <a 
                href="https://maps.google.com/?q=Balatonmáriafürdő,+Hullám+u.+218"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 text-sm hover:text-amber-400 transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Héliosz Gyorsétterem. Minden jog fenntartva.
            </p>
            <p className="text-gray-400 text-sm">
              Készítve ❤️-tel Balatonmáriafürdőn
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
