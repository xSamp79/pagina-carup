'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { menuCategories } from '@/lib/menu-data';
import { ShoppingCart, Plus, Minus, Trash2, Send } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface CartItem {
  category: string;
  item: string;
  price: number;
  quantity: number;
}

export default function OrderPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push('/auth/login');
        return;
      }

      setUser(user);
      setLoading(false);
    };

    checkUser();
  }, [router]);

  const addToCart = (category: string, item: string, price: number) => {
    const existingItem = cart.find(
      (cartItem) => cartItem.category === category && cartItem.item === item
    );

    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.category === category && cartItem.item === item
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { category, item, price, quantity: 1 }]);
    }
  };

  const updateQuantity = (category: string, item: string, change: number) => {
    setCart(
      cart
        .map((cartItem) =>
          cartItem.category === category && cartItem.item === item
            ? { ...cartItem, quantity: Math.max(0, cartItem.quantity + change) }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const removeItem = (category: string, item: string) => {
    setCart(cart.filter((cartItem) => !(cartItem.category === category && cartItem.item === item)));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }

    let message = '¡Hola! Me gustaría hacer un pedido:\n\n';

    cart.forEach((item) => {
      message += `${item.quantity}x ${item.item} ($${item.price} c/u)\n`;
    });

    message += `\n*Total: $${getTotalPrice().toFixed(2)}*\n\n`;

    if (deliveryAddress) {
      message += `Dirección de entrega: ${deliveryAddress}\n`;
    }

    if (notes) {
      message += `Notas: ${notes}\n`;
    }

    const whatsappUrl = `https://wa.me/584241234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-yellow-600">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-12">
            <span className="text-yellow-600">Realizar Pedido</span>
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {menuCategories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white rounded-2xl shadow-lg p-6 border-2 border-yellow-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-yellow-600">
                      {category.name}
                    </h2>
                    <span className="text-2xl font-bold text-yellow-600">
                      ${category.price}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {category.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{item.name}</p>
                          {item.description && (
                            <p className="text-xs text-red-600">{item.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => addToCart(category.name, item.name, category.price)}
                          className="ml-2 bg-yellow-500 text-white p-2 rounded-lg hover:bg-yellow-600 transition-colors"
                        >
                          <Plus className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-white rounded-2xl shadow-lg p-6 border-2 border-yellow-200">
                <div className="flex items-center space-x-2 mb-6">
                  <ShoppingCart className="h-6 w-6 text-yellow-600" />
                  <h2 className="text-2xl font-bold text-gray-800">Tu Pedido</h2>
                </div>

                {cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Tu carrito está vacío
                  </p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{item.item}</p>
                          <p className="text-sm text-gray-600">${item.price} c/u</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.category, item.item, -1)}
                            className="bg-gray-200 text-gray-700 p-1 rounded hover:bg-gray-300"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-semibold w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.category, item.item, 1)}
                            className="bg-yellow-500 text-white p-1 rounded hover:bg-yellow-600"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => removeItem(item.category, item.item)}
                            className="bg-red-500 text-white p-1 rounded hover:bg-red-600 ml-2"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="border-t-2 border-yellow-200 pt-4">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Dirección de Entrega
                          </label>
                          <textarea
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                            rows={2}
                            placeholder="Ej: Av. Principal, Edificio..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notas Adicionales
                          </label>
                          <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                            rows={2}
                            placeholder="Ej: Sin cebolla, extra picante..."
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-2xl font-bold pt-4 border-t-2 border-yellow-200">
                      <span className="text-gray-800">Total:</span>
                      <span className="text-yellow-600">${getTotalPrice().toFixed(2)}</span>
                    </div>

                    <button
                      onClick={handleWhatsAppOrder}
                      className="w-full bg-green-500 text-white py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Send className="h-5 w-5" />
                      <span>Enviar por WhatsApp</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
