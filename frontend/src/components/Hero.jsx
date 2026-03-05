import { MapPin, Star, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { restaurantInfo } from '../data/mock';

export const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1734974121561-11aee7d3cebd" 
          alt="Héliosz Gyros"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 backdrop-blur-sm">
              <Star className="w-4 h-4 mr-1 fill-amber-300" />
              {restaurantInfo.rating} ⭐ ({restaurantInfo.reviewCount} értékelés)
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
                  Héliosz
                </span>
                <br />
                <span className="text-white">Gyorsétterem</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-xl">
                {restaurantInfo.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => scrollToSection('menu')}
              >
                Menü megtekintése
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-6 transition-all duration-300"
                onClick={() => window.open('https://maps.google.com/?q=Balatonmáriafürdő,+Hullám+u.+218', '_blank')}
              >
                <MapPin className="w-5 h-5 mr-2" />
                Útvonalterv
              </Button>
            </div>

            <div className="flex items-center space-x-2 text-gray-300">
              <MapPin className="w-5 h-5 text-amber-400" />
              <span className="text-lg">Balatonmáriafürdő, Hullám u. 218</span>
            </div>
          </div>

          {/* Right Content - Map Preview */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl hover:scale-105 transition-transform duration-300">
              <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src={restaurantInfo.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Héliosz Gyorsétterem helye"
                ></iframe>
              </div>
              <div className="mt-4 text-center">
                <p className="text-white font-semibold text-lg">Találj meg minket könnyen!</p>
                <p className="text-gray-300 text-sm mt-1">Balatonmáriafürdő szívében</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};
