'use client';

import { useState, useEffect } from 'react';

export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Menu, X, ShoppingCart, User, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };

    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        (async () => {
          setUser(session?.user || null);
        })();
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl sm:text-3xl font-bold">
              <span className="text-yellow-500">Caru</span>
              <span className="text-yellow-600">panadas</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/#menu"
              className="text-gray-700 hover:text-yellow-600 transition-colors font-medium"
            >
              Menú
            </Link>
            <Link
              href="/#horarios"
              className="text-gray-700 hover:text-yellow-600 transition-colors font-medium"
            >
              Horarios
            </Link>
            <Link
              href="/#delivery"
              className="text-gray-700 hover:text-yellow-600 transition-colors font-medium"
            >
              Delivery
            </Link>
            <Link
              href="/#ubicacion"
              className="text-gray-700 hover:text-yellow-600 transition-colors font-medium"
            >
              Ubicación
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/order"
                  className="flex items-center space-x-2 bg-yellow-500 text-white px-6 py-2 rounded-full hover:bg-yellow-600 transition-colors font-semibold"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Ordenar</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-gray-700 hover:text-yellow-600 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="flex items-center space-x-2 bg-yellow-500 text-white px-6 py-2 rounded-full hover:bg-yellow-600 transition-colors font-semibold"
              >
                <User className="h-5 w-5" />
                <span>Ingresar</span>
              </Link>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-yellow-600 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <Link
              href="/#menu"
              className="block text-gray-700 hover:text-yellow-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Menú
            </Link>
            <Link
              href="/#horarios"
              className="block text-gray-700 hover:text-yellow-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Horarios
            </Link>
            <Link
              href="/#delivery"
              className="block text-gray-700 hover:text-yellow-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Delivery
            </Link>
            <Link
              href="/#ubicacion"
              className="block text-gray-700 hover:text-yellow-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Ubicación
            </Link>
            {user ? (
              <>
                <Link
                  href="/order"
                  className="block bg-yellow-500 text-white px-6 py-2 rounded-full hover:bg-yellow-600 transition-colors font-semibold text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Ordenar Ahora
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-700 hover:text-yellow-600 transition-colors font-medium"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <Link
                href="/auth/login"
                className="block bg-yellow-500 text-white px-6 py-2 rounded-full hover:bg-yellow-600 transition-colors font-semibold text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Ingresar
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
