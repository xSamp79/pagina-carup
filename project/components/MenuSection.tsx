'use client';

import { useState } from 'react';
import { menuCategories, drinksMenu, combos, extras } from '@/lib/menu-data';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function MenuSection() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-yellow-600">Menú</span>
          </h2>
          <p className="text-xl text-gray-600">18 cm de puro sabor</p>
        </div>

        <div className="space-y-6">
          {menuCategories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-yellow-200 hover:border-yellow-400 transition-all"
            >
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full px-6 py-6 flex items-center justify-between hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center justify-between w-full">
                  <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">
                    {category.name}
                  </h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl sm:text-4xl font-bold text-yellow-600">
                      ${category.price}
                    </span>
                    {expandedCategory === category.id ? (
                      <ChevronUp className="h-6 w-6 text-yellow-600" />
                    ) : (
                      <ChevronDown className="h-6 w-6 text-yellow-600" />
                    )}
                  </div>
                </div>
              </button>

              {expandedCategory === category.id && (
                <div className="px-6 pb-6 border-t-2 border-yellow-100">
                  <div className="pt-6 grid gap-4 sm:grid-cols-2">
                    {category.items.map((item, index) => (
                      <div
                        key={index}
                        className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                      >
                        <h4 className="font-semibold text-lg text-gray-800">
                          {item.name}
                        </h4>
                        {item.description && (
                          <p className="text-sm text-red-600 mt-1">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-yellow-200">
            <h3 className="text-3xl font-bold text-yellow-600 mb-6">BEBIDAS</h3>
            <div className="space-y-6">
              {drinksMenu.map((section, index) => (
                <div key={index} className="border-b border-yellow-100 pb-4 last:border-0">
                  <h4 className="font-bold text-xl text-gray-800 mb-3">
                    {section.category}
                  </h4>
                  <div className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-gray-700">{item.name}</p>
                          {item.description && (
                            <p className="text-sm text-gray-500">{item.description}</p>
                          )}
                        </div>
                        {item.price > 0 && (
                          <span className="font-bold text-yellow-600 ml-4">
                            ${item.price}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-yellow-200">
              <h3 className="text-3xl font-bold text-yellow-600 mb-4">COMBOS</h3>
              <p className="text-sm text-gray-600 mb-6 font-semibold">
                SOLO DELIVERY Y PICK-UP
              </p>
              <div className="space-y-4">
                {combos.map((combo, index) => (
                  <div
                    key={index}
                    className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-800">
                          {combo.name}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {combo.description}
                        </p>
                      </div>
                      <span className="font-bold text-2xl text-yellow-600 ml-4">
                        ${combo.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-yellow-200">
              <h3 className="text-3xl font-bold text-yellow-600 mb-6">EXTRAS</h3>
              <div className="space-y-3">
                {extras.map((extra, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                  >
                    <span className="font-medium text-gray-700">{extra.name}</span>
                    <span className="font-bold text-xl text-yellow-600">
                      ${extra.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
