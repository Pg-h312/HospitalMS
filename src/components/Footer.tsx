import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Github,
  Phone,
  Mail
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10 py-6">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* BRAND */}
          <div>
            <h2 className="text-xl font-bold text-white tracking-wide">
              Hospital Management
            </h2>
            <p className="text-gray-400 mt-2 text-sm leading-relaxed">
              Smart healthcare workflow system built for hospitals,
              doctors & patients.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-md font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {["Dashboard", "Appointments", "Patient Records", "Billing", "Inventory"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-blue-400 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-md font-semibold text-white mb-3">Contact Us</h3>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" /> +91 98765 43210
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" /> support@hospitalms.com
              </p>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="hover:text-blue-400 transition duration-200 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-pink-500 transition duration-200 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-300 transition duration-200 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM LINE */}
        <div className="border-t border-gray-700 mt-6 pt-3 text-center text-xs">
          © {new Date().getFullYear()} <span className="font-semibold text-white">HospitalMS</span> — All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
