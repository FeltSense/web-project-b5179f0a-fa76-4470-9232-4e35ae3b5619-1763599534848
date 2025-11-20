import { Calendar, Award, Users, TrendingUp, Clock, Dumbbell, Star, CheckCircle } from 'lucide-react';

export default function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transform Your Fitness Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            World-class facilities, expert trainers, and proven results - everything you need to achieve your goals
          </p>
        </div>

        {/* BENTO GRID LAYOUT - Featured cards with images + smaller icon cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* FEATURED CARD 1 - Large with Image (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80" 
                alt="Fitness Classes"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-orange-600 p-3 rounded-lg inline-block mb-3">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Live Class Schedule</h3>
                <p className="text-gray-200 text-sm">Real-time availability & instant booking</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-orange-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">50+ weekly classes including HIIT, Yoga, Spin & Boxing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-orange-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Book your spot up to 7 days in advance</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-orange-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Small class sizes (max 15) for personalized attention</span>
                </li>
              </ul>
              <button className="mt-6 w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-300">
                View Schedule
              </button>
            </div>
          </div>

          {/* ICON CARD 1 - Personal Trainers */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
            <div className="bg-orange-50 p-4 rounded-lg inline-block mb-4">
              <Award className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Expert Trainers</h3>
            <p className="text-gray-600 mb-4">
              Certified professionals with proven track records
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-gray-700">
                <Star className="w-4 h-4 text-orange-600 mr-2" />
                NASM & ACE Certified
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <Star className="w-4 h-4 text-orange-600 mr-2" />
                Specialized Programs
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <Star className="w-4 h-4 text-orange-600 mr-2" />
                Nutrition Guidance
              </li>
            </ul>
            <a href="#trainers" className="text-orange-600 font-semibold hover:text-orange-700 inline-flex items-center">
              Meet Our Team
              <TrendingUp className="w-4 h-4 ml-2" />
            </a>
          </div>

          {/* ICON CARD 2 - Membership Tiers */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
            <div className="bg-orange-50 p-4 rounded-lg inline-block mb-4">
              <Users className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Flexible Plans</h3>
            <p className="text-gray-600 mb-4">
              Choose the membership that fits your lifestyle
            </p>
            <div className="space-y-3 mb-6">
              <div className="border-l-4 border-orange-600 pl-3">
                <p className="font-semibold text-gray-900">Basic</p>
                <p className="text-sm text-gray-600">Gym access 24/7</p>
              </div>
              <div className="border-l-4 border-orange-600 pl-3">
                <p className="font-semibold text-gray-900">Pro</p>
                <p className="text-sm text-gray-600">+ All classes</p>
              </div>
              <div className="border-l-4 border-orange-600 pl-3">
                <p className="font-semibold text-gray-900">Elite</p>
                <p className="text-sm text-gray-600">+ Personal training</p>
              </div>
            </div>
            <a href="#pricing" className="text-orange-600 font-semibold hover:text-orange-700 inline-flex items-center">
              Compare Plans
              <TrendingUp className="w-4 h-4 ml-2" />
            </a>
          </div>

          {/* ICON CARD 3 - Success Stories (Small) */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
            <div className="bg-orange-50 p-4 rounded-lg inline-block mb-4">
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Real Results</h3>
            <p className="text-gray-600 mb-6">
              Join 2,500+ members who transformed their lives
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-bold text-orange-600">4.9</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-orange-600 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600">Average member rating</p>
            </div>
            <a href="#success" className="text-orange-600 font-semibold hover:text-orange-700 inline-flex items-center">
              View Stories
              <TrendingUp className="w-4 h-4 ml-2" />
            </a>
          </div>

          {/* FEATURED CARD 2 - Large with Image (Spans 3 columns) */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-full min-h-[320px]">
                <img 
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80" 
                  alt="Transformation Success"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 bg-orange-600 text-white px-4 py-2 rounded-lg font-bold">
                  Success Stories
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="bg-orange-50 p-3 rounded-lg inline-block mb-4 w-fit">
                  <Dumbbell className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Transformation Gallery</h3>
                <p className="text-gray-600 mb-6">
                  Real members, real transformations. See the incredible results our community has achieved with dedicated training and expert guidance.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">-50lbs</p>
                    <p className="text-sm text-gray-600">Avg. Weight Loss</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">90%</p>
                    <p className="text-sm text-gray-600">Goal Achievement</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">6mo</p>
                    <p className="text-sm text-gray-600">Avg. Timeline</p>
                  </div>
                </div>
                <button className="bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-300 w-full">
                  Start Your Journey
                </button>
              </div>
            </div>
          </div>

          {/* ICON CARD 4 - State-of-the-art Equipment */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
            <div className="bg-orange-50 p-4 rounded-lg inline-block mb-4">
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">24/7 Access</h3>
            <p className="text-gray-600 mb-4">
              Train on your schedule, any time day or night
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-gray-700">
                <CheckCircle className="w-4 h-4 text-orange-600 mr-2" />
                Secure key fob entry
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <CheckCircle className="w-4 h-4 text-orange-600 mr-2" />
                Premium equipment
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <CheckCircle className="w-4 h-4 text-orange-600 mr-2" />
                Multiple locations
              </li>
            </ul>
            <a href="#facilities" className="text-orange-600 font-semibold hover:text-orange-700 inline-flex items-center">
              Tour Facilities
              <TrendingUp className="w-4 h-4 ml-2" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}