import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { restaurantInfo } from '../data/mock';

export const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Kapcsolat és Elérhetőség
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">
            Látogass el hozzánk vagy hívj minket!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-0 shadow-xl bg-white">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Címünk</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {restaurantInfo.address.street}<br />
                      {restaurantInfo.address.city}<br />
                      {restaurantInfo.address.postal}<br />
                      {restaurantInfo.address.country}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-white">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Nyitvatartás</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {restaurantInfo.openingHours}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-white">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Telefonszám</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {restaurantInfo.phone}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white flex-1"
                onClick={() => window.open('https://maps.google.com/?q=Balatonmáriafürdő,+Hullám+u.+218', '_blank')}
              >
                <Navigation className="w-5 h-5 mr-2" />
                Útvonalterv Google Maps-ben
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white flex-1"
                onClick={() => window.open('tel:+36301234567')}
              >
                <Phone className="w-5 h-5 mr-2" />
                Hívás most
              </Button>
            </div>
          </div>

          {/* Map */}
          <Card className="border-0 shadow-2xl overflow-hidden bg-white">
            <CardContent className="p-0">
              <div className="aspect-square lg:aspect-auto lg:h-full min-h-[400px]">
                <iframe
                  src={restaurantInfo.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Héliosz Gyorsétterem térkép"
                  className="w-full h-full"
                ></iframe>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
