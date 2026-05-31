import Link from 'next/link';
import { Coffee, Utensils } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 min-h-screen sm:min-h-[600px] lg:min-h-screen flex items-center justify-center pt-16 sm:pt-20">
      <div className="container-max w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h1 className="heading-xl text-amber-950 mb-4">
                Brew & Bite Excellence
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                Discover the perfect blend of expertly crafted coffee and delicious food. Every cup and plate tells a story of passion and quality.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#menu" className="btn-primary text-center">
                Explore Menu
              </Link>
              <Link href="/contact" className="btn-secondary text-center">
                Visit Us
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-8">
              <div className="flex gap-3">
                <Coffee className="w-6 h-6 sm:w-8 sm:h-8 text-amber-700 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">Premium Coffee</p>
                  <p className="text-gray-600 text-xs sm:text-sm">Sourced globally</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Utensils className="w-6 h-6 sm:w-8 sm:h-8 text-amber-700 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">Fresh Food</p>
                  <p className="text-gray-600 text-xs sm:text-sm">Made daily</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image/Illustration */}
          <div className="h-80 sm:h-96 lg:h-full min-h-80 bg-gradient-to-br from-amber-300 via-orange-200 to-red-200 rounded-2xl flex items-center justify-center shadow-lg">
            <div className="text-center">
              <Coffee className="w-24 h-24 sm:w-32 sm:h-32 text-amber-900 mx-auto mb-4" />
              <p className="text-amber-900 font-semibold text-sm sm:text-base">
                Premium Coffee & Food
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
