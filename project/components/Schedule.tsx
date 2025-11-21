'use client';

import { Clock } from 'lucide-react';
import { schedule } from '@/lib/menu-data';

export default function Schedule() {
  return (
    <section id="horarios" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-yellow-600">Horarios</span>
          </h2>
          <p className="text-xl text-gray-600">Sede El Bosque</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-2xl p-8 sm:p-12 border-2 border-yellow-200">
          <div className="space-y-8">
            <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <Clock className="h-8 w-8 text-yellow-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {schedule.weekdays.days}
                </h3>
                <p className="text-3xl font-bold text-yellow-600">
                  {schedule.weekdays.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <Clock className="h-8 w-8 text-yellow-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {schedule.weekend.days}
                </h3>
                <p className="text-3xl font-bold text-yellow-600">
                  {schedule.weekend.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <Clock className="h-8 w-8 text-yellow-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {schedule.sunday.days}
                </h3>
                <p className="text-3xl font-bold text-yellow-600">
                  {schedule.sunday.hours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
