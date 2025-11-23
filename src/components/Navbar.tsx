import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-black text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold text-lg">
            H
          </div>
          <Link to="/dashboard" className="text-xl font-semibold tracking-wide">
            HMS
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">

          {/* ACCOUNT BUTTON */}
          <button
            onClick={() => navigate("/account")}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-900 text-blue-300 
                       hover:bg-blue-800 transition-all shadow-sm"
          >
            <span className="hidden sm:inline text-blue-300 font-medium">
              Account
            </span>
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden p-2 rounded hover:bg-gray-800 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-700 py-3 px-4 space-y-3 animate-slideDown">

          <button
            onClick={() => {
              setOpen(false);
              navigate("/account");
            }}
            className="block w-full text-left px-4 py-2 rounded-md bg-blue-900 text-blue-300 
                       hover:bg-blue-800 transition"
          >
            Account
          </button>
        </div>
      )}
    </header>
  );
}
