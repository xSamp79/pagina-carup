'use client';

import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

export default function DeliveryApps() {
  return (
    <section id="delivery" className="py-20 bg-gradient-to-br from-yellow-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-yellow-600">Pide a Domicilio</span>
          </h2>
          <p className="text-xl text-gray-600">
            También nos encuentras en tus apps favoritas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <a
            href="https://www.yummy.com.ve"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-yellow-200 hover:border-yellow-400"
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                <span className="text-white text-5xl font-bold">Y</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-800">Yummy</h3>
              <p className="text-gray-600 text-center">
                Ordena tus empanadas favoritas a través de Yummy
              </p>
              <div className="flex items-center space-x-2 text-yellow-600 font-semibold">
                <span>Ir a Yummy</span>
                <ExternalLink className="h-5 w-5" />
              </div>
            </div>
          </a>

          <a
            href="https://www.pedidosya.com.ve"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-yellow-200 hover:border-yellow-400"
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="w-32 h-32 bg-gradient-to-br from-pink-500 to-red-500 rounded-3xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                <span className="text-white text-5xl font-bold">P</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-800">PedidosYa</h3>
              <p className="text-gray-600 text-center">
                Ordena tus empanadas favoritas a través de PedidosYa
              </p>
              <div className="flex items-center space-x-2 text-yellow-600 font-semibold">
                <span>Ir a PedidosYa</span>
                <ExternalLink className="h-5 w-5" />
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
