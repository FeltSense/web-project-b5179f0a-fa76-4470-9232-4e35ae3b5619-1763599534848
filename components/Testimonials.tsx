import React from 'react';
import Image from 'next/image';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Marathon Runner",
      image: "https://i.pravatar.cc/150?img=5",
      quote: "FitForce transformed my training completely. The personalized workout plans and expert trainers helped me shave 15 minutes off my marathon time. This isn't just a gym—it's a performance center.",
      stars: 5,
      height: "md:row-span-2"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Entrepreneur",
      image: "https://i.pravatar.cc/150?img=12",
      quote: "Best investment I've made in myself. Lost 30 pounds in 4 months and gained incredible energy. The community here pushes you to be your absolute best every single day.",
      stars: 5,
      height: "md:row-span-1"
    },
    {
      id: 3,
      name: "Emily Chen",
      role: "Yoga Enthusiast",
      image: "https://i.pravatar.cc/150?img=9",
      quote: "The variety of classes and state-of-the-art equipment keeps me motivated. I've never felt stronger or more confident. FitForce isn't just about fitness—it's about lifestyle transformation.",
      stars: 5,
      height: "md:row-span-1"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Real Results, Real People
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of members who've transformed their lives at FitForce
          </p>
        </div>

        {/* Masonry Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:auto-rows-auto">
          {/* Testimonial 1 - Large Card (Spans 2 rows on desktop) */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 md:row-span-2 flex flex-col">
            <div className="flex items-start gap-6 mb-6">
              <Image
                src={testimonials[0].image}
                alt={testimonials[0].name}
                width={96}
                height={96}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover shadow-md flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonials[0].stars)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-2xl">⭐</span>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[0].name}
                </h3>
                <p className="text-orange-600 font-semibold text-sm">
                  {testimonials[0].role}
                </p>
              </div>
            </div>
            <blockquote className="text-gray-700 italic text-lg md:text-xl leading-relaxed flex-1">
              "{testimonials[0].quote}"
            </blockquote>
          </div>

          {/* Testimonial 2 - Medium Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <div className="flex items-start gap-6 mb-6">
              <Image
                src={testimonials[1].image}
                alt={testimonials[1].name}
                width={80}
                height={80}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shadow-md flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonials[1].stars)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-2xl">⭐</span>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[1].name}
                </h3>
                <p className="text-orange-600 font-semibold text-sm">
                  {testimonials[1].role}
                </p>
              </div>
            </div>
            <blockquote className="text-gray-700 italic text-lg leading-relaxed flex-1">
              "{testimonials[1].quote}"
            </blockquote>
          </div>

          {/* Testimonial 3 - Medium Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <div className="flex items-start gap-6 mb-6">
              <Image
                src={testimonials[2].image}
                alt={testimonials[2].name}
                width={80}
                height={80}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shadow-md flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonials[2].stars)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-2xl">⭐</span>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[2].name}
                </h3>
                <p className="text-orange-600 font-semibold text-sm">
                  {testimonials[2].role}
                </p>
              </div>
            </div>
            <blockquote className="text-gray-700 italic text-lg leading-relaxed flex-1">
              "{testimonials[2].quote}"
            </blockquote>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition-colors duration-300 shadow-lg hover:shadow-xl">
            Start Your Transformation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
