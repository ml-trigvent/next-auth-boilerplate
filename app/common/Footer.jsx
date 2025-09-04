// components/Footer.jsx

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">YourBrand</h3>
          <p className="text-sm">
            Providing innovative solutions to help your business grow. We focus on quality,
            efficiency, and customer satisfaction.
          </p>
          <p className="text-sm">© 2024 YourBrand. All rights reserved.</p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-white transition-colors duration-300">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors duration-300">Services</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition-colors duration-300">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors duration-300">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors duration-300" aria-label="Facebook">
              {/* SVG for Facebook */}
              <svg fill="currentColor" stroke="none" viewBox="0 0 24 24" className="w-6 h-6"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.264c-1.248 0-1.647.778-1.647 1.564V12h2.775l-.443 2.89h-2.332v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300" aria-label="Twitter">
              {/* SVG for Twitter */}
              <svg fill="currentColor" stroke="none" viewBox="0 0 24 24" className="w-6 h-6"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.49-1.75.85-2.72 1.05-.78-.83-1.89-1.35-3.13-1.35-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.11.99-3.57-.18-6.74-1.89-8.86-4.49-.37.64-.58 1.38-.58 2.18 0 1.49.76 2.81 1.91 3.59-.7-.02-1.37-.21-1.95-.53v.05c0 2.08 1.48 3.82 3.44 4.21-.36.1-.73.15-1.11.15-.27 0-.53-.03-.79-.08.55 1.7 2.14 2.94 4.02 2.97-1.47 1.15-3.32 1.84-5.32 1.84-.35 0-.69-.02-1.03-.06 1.9 1.22 4.15 1.94 6.61 1.94 7.94 0 12.28-6.57 12.28-12.28 0-.19-.01-.38-.01-.56.84-.6 1.57-1.35 2.14-2.2z"></path></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300" aria-label="Instagram">
              {/* SVG for Instagram */}
              <svg fill="currentColor" stroke="none" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 2.163c3.204 0 3.584.012 4.85.07c3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.645.07 4.85s-.012 3.584-.07 4.85c-.148 3.252-1.691 4.771-4.919 4.919-.058.058-1.265.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.584.07-4.85c.148-3.252 1.691-4.771 4.919-4.919.058-.058 1.265-.07 4.85-.07zm0-2.163c-3.695 0-4.067.016-5.48.077-3.951.196-6.414 2.128-6.609 6.609-.061 1.413-.077 1.785-.077 5.48s.016 4.067.077 5.48c.196 3.951 2.128 6.414 6.609 6.609 1.413.061 1.785.077 5.48.077s4.067-.016 5.48-.077c3.951-.196 6.414-2.128 6.609-6.609.061-1.413.077-1.785.077-5.48s-.016-4.067-.077-5.48c-.196-3.951-2.128-6.414-6.609-6.609-1.413-.061-1.785-.077-5.48-.077zm0 5.836c-3.414 0-6.164 2.75-6.164 6.164s2.75 6.164 6.164 6.164 6.164-2.75 6.164-6.164-2.75-6.164-6.164-6.164zm0 10.164c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zM16.5 6.5c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5z"></path></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}