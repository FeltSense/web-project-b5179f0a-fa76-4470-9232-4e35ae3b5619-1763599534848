"use client";

import { Check, Zap, Crown, Shield, Star, Sparkles } from 'lucide-react';

export default function Pricing() {
  const handleCheckout = () => {
    window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00';
  };

  const features = [
    { icon: Crown, text: "Premium Gym Website Design" },
    { icon: Zap, text: "Mobile-Responsive & Fast Loading" },
    { icon: Shield, text: "SEO Optimized for Local Search" },
    { icon: Star, text: "Class Schedule Integration" },
    { icon: Sparkles, text: "Member Testimonials Section" },
    { icon: Check, text: "Contact Form & Google Maps" },
    { icon: Check, text: "Social Media Integration" },
    { icon: Check, text: "Professional Brand Colors" },
  ];

  return (
    <section id="pricing" className="relative py-32 bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>LIMITED TIME OFFER</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Launch Your Gym Website
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to attract new members and grow your fitness business
          </p>
        </div>

        {/* Hero Pricing Card */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Best Value Badge */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>BEST VALUE FOR GYMS</span>
              </div>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-12 md:p-16 border-4 border-orange-100 hover:border-orange-200 transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Price */}
                <div className="text-center md:text-left">
                  <div className="inline-block mb-6">
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl">
                      <div className="flex items-start justify-center md:justify-start gap-2">
                        <span className="text-4xl font-bold text-orange-600 mt-2">$</span>
                        <span className="text-8xl md:text-9xl font-black bg-gradient-to-br from-orange-600 to-orange-500 bg-clip-text text-transparent">
                          29
                        </span>
                      </div>
                      <p className="text-gray-600 font-semibold mt-2">One-Time Payment</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <Check className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-gray-700 font-medium">No Monthly Fees</span>
                    </div>
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <Check className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-gray-700 font-medium">Lifetime Updates</span>
                    </div>
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <Check className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-gray-700 font-medium">Full Source Code</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white px-10 py-6 rounded-2xl text-xl font-bold hover:from-orange-700 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 group"
                  >
                    <span>Get Your Website - $29</span>
                    <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  </button>

                  <p className="text-sm text-gray-500 mt-4 text-center md:text-left">
                    🔒 Secure payment via Stripe
                  </p>
                </div>

                {/* Right Side - Features */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included:</h3>
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl hover:bg-orange-50 transition-colors duration-200 group"
                      >
                        <div className="bg-white p-2 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                          <Icon className="w-5 h-5 text-orange-600" />
                        </div>
                        <span className="text-gray-700 font-medium pt-1">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Trust Bar */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-wrap items-center justify-center gap-8 text-center">
                  <div className="flex items-center gap-2">
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <Zap className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-gray-900">Instant Access</p>
                      <p className="text-xs text-gray-600">Deploy in minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <Shield className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-gray-900">Money Back</p>
                      <p className="text-xs text-gray-600">30-day guarantee</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <Star className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-gray-900">Pro Quality</p>
                      <p className="text-xs text-gray-600">Worth $500+</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
            ))}
          </div>
          <p className="text-gray-600">
            <span className="font-bold text-gray-900">500+ gym owners</span> have already launched with us
          </p>
        </div>
      </div>
    </section>
  );
}
