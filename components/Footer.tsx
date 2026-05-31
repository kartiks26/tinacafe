import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-4">Tina Cafe</h3>
            <p className="text-gray-400 text-sm">
              Where passion meets flavor. Every cup of coffee and bite of food is crafted with love.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-amber-400" />
                <span>123 Coffee Street, Brew City, BC 12345</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 flex-shrink-0 text-amber-400" />
                <a href="tel:+1234567890" className="hover:text-amber-400 transition-colors">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 flex-shrink-0 text-amber-400" />
                <a href="mailto:info@tinacafe.com" className="hover:text-amber-400 transition-colors">
                  info@tinacafe.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex gap-3 items-center">
                <Clock className="w-4 h-4 flex-shrink-0 text-amber-400" />
                <span>Mon-Fri: 7am - 7pm</span>
              </li>
              <li className="ml-7">Sat-Sun: 8am - 6pm</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#menu" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500 text-sm">
            &copy; 2024 Tina Cafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
