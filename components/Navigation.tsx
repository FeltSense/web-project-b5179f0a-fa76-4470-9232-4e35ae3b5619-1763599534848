"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">FitForce</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#programs"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Programs
            </Link>
            <Link
              href="#classes"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Classes
            </Link>
            <Link
              href="#trainers"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Trainers
            </Link>
            <Link
              href="#pricing"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#contact"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Contact
            </Link>
            <Link
              href="#join"
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-orange-600 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-6 space-y-4">
            <Link
              href="#programs"
              className="block text-gray-700 hover:text-orange-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Programs
            </Link>
            <Link
              href="#classes"
              className="block text-gray-700 hover:text-orange-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Classes
            </Link>
            <Link
              href="#trainers"
              className="block text-gray-700 hover:text-orange-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Trainers
            </Link>
            <Link
              href="#pricing"
              className="block text-gray-700 hover:text-orange-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="#contact"
              className="block text-gray-700 hover:text-orange-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="#join"
              className="block w-full text-center bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Join Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
