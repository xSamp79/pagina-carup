'use client';

import { Instagram, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-yellow-400">Caru</span>
              <span className="text-yellow-500">panadas</span>
            </h3>
            <p className="text-gray-400">
              18 cm de puro sabor. Las mejores empanadas de Venezuela.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-yellow-400" />
              <span>Ubicación</span>
            </h4>
            <p className="text-gray-400">
              El Bosque, Chacao<br />
              Caracas, Venezuela
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-400" />
              <span>Síguenos</span>
            </h4>
            <a
              href="https://www.instagram.com/carupanadas/?hl=es"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-yellow-400 transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span>@carupanadas</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Carupanadas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
