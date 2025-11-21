'use client';

import { MapPin, Instagram } from 'lucide-react';

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-yellow-600">Ubicación</span>
          </h2>
          <p className="text-xl text-gray-600">Encuéntranos en El Bosque</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl shadow-lg p-8 border-2 border-yellow-200">
            <div className="flex items-start space-x-4 mb-6">
              <MapPin className="h-8 w-8 text-yellow-600 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Sede El Bosque
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  El Bosque, Chacao<br />
                  Caracas, Venezuela
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://www.instagram.com/carupanadas/?hl=es"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:scale-105 border-2 border-pink-200 hover:border-pink-400"
              >
                <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-yellow-500 rounded-2xl p-4">
                  <Instagram className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-800 group-hover:text-pink-600 transition-colors">
                    @carupanadas
                  </h4>
                  <p className="text-gray-600">Síguenos en Instagram</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-yellow-200 h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3922.3558088437835!2d-66.85385708518633!3d10.494442392600448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2a58d23f8f77db%3A0x6e6a4f5e5e5e5e5e!2sEl%20Bosque%2C%20Caracas%2C%20Miranda%2C%20Venezuela!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Carupanadas"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
