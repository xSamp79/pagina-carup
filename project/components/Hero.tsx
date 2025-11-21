'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-8">
          <div className="inline-block">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4">
              <span className="text-yellow-500">Caru</span>
              <span className="text-yellow-600">panadas</span>
            </h1>
            <div className="flex items-center justify-center space-x-2 text-xl sm:text-2xl text-gray-700">
              <span className="text-green-600">🌴</span>
              <span className="font-medium">18 cm de puro sabor</span>
            </div>
          </div>

          <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 max-w-3xl mx-auto font-light">
            Las mejores empanadas de Venezuela
          </p>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Ubicados en El Bosque, Chacao. Disfruta del auténtico sabor carupanero.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link
              href="/order"
              className="bg-yellow-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Ordenar Ahora
            </Link>
            <Link
              href="/#menu"
              className="bg-white text-yellow-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all border-2 border-yellow-500 transform hover:scale-105"
            >
              Ver Menú
            </Link>
          </div>

          <div className="pt-12">
            <Link href="/#menu" className="inline-block animate-bounce">
              <ChevronDown className="h-10 w-10 text-yellow-600" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
