import React from 'react';
import { 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaYoutube, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPhoneAlt,
  FaGraduationCap
} from 'react-icons/fa';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <>
      {/* Spacer div to add gap before footer */}
      <div className="h-18 bg-transparent"></div>
      
      <footer className="bg-gray-80 text-gray-700 dark:bg-gray-900 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand & About */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="bg-blue-600 text-white rounded-full p-2">
                <FaGraduationCap className="text-xl" />
              </span>
              EduLynk LMS
            </h2>
            <p className="text-sm leading-6 mb-4">
              Transforming education through innovative learning solutions. Our platform connects students with quality resources across the nation.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400" />
                <span>Thimi, Bhaktapur</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-600 dark:text-blue-400" />
                <span>contact@edulynk.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-blue-600 dark:text-blue-400" />
                <span>+977 938409429</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-300 dark:border-gray-700 pb-2">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="/courses" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">All Courses</a></li>
              <li><a href="/features" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="/pricing" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Pricing</a></li>
              <li><a href="/success" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Success Stories</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-300 dark:border-gray-700 pb-2">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="/help" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Help Center</a></li>
              <li><a href="/terms" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</a></li>
              <li><a href="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="/status" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">System Status</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-300 dark:border-gray-700 pb-2">Stay Updated</h3>
            <p className="text-sm mb-4">Subscribe to our newsletter for the latest course updates.</p>
            <form className="flex flex-col gap-3">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors">
                Subscribe
              </Button>
            </form>
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Follow Us</h4>
              <div className="flex gap-3">
                <a href="#" aria-label="Facebook" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                  <FaFacebook className="text-xl" />
                </a>
                <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-blue-400 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                  <FaTwitter className="text-xl" />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-gray-500 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                  <FaLinkedin className="text-xl" />
                </a>
                <a href="#" aria-label="YouTube" className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors">
                  <FaYoutube className="text-xl" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-200 dark:border-gray-800 py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
            <span>&copy; {new Date().getFullYear()} EduLynk LMS. All rights reserved.</span>
            <div className="flex gap-4 mt-3 md:mt-0">
              <a href="/accessibility" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Accessibility</a>
              <a href="/sitemap" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Sitemap</a>
              <a href="/careers" className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">Careers</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;