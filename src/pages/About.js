import React from 'react';
import CTAButton from '../components/CTAButton';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Novexcash</h1>
          <p className="text-xl text-primary-100">
            Your trusted platform for earning money online through simple, legitimate tasks
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto">
          {/* What is Novexcash Section */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What is Novexcash?</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Novexcash is a leading online earning platform that connects users with legitimate opportunities to make money from the comfort of their homes. We provide a secure, user-friendly environment where anyone can earn income by completing simple tasks, watching videos, participating in challenges, and taking advantage of various promotional offers.
              </p>
            </div>
          </div>

          {/* Our Mission Section */}
          <div className="mb-16">
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl shadow-lg p-8 md:p-12 border border-primary-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our mission is to democratize online earning opportunities and make them accessible to everyone, regardless of their location, background, or experience level. We believe that everyone deserves the chance to earn extra income through legitimate, flexible work opportunities that fit their lifestyle.
              </p>
            </div>
          </div>

          {/* Why Choose Novexcash Section */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900 text-center">Why Choose Novexcash?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">100% Free to Join</h3>
                <p className="text-gray-700 leading-relaxed">
                  No credit card required. Start earning immediately after signing up.
                </p>
              </div>

              <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Flexible Schedule</h3>
                <p className="text-gray-700 leading-relaxed">
                  Work whenever you want, wherever you want. Choose tasks that fit your schedule and availability.
                </p>
              </div>

              <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v2a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Fast Payouts</h3>
                <p className="text-gray-700 leading-relaxed">
                  Get paid quickly through multiple payment methods. Withdraw your earnings whenever you're ready.
                </p>
              </div>

              <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Trusted Platform</h3>
                <p className="text-gray-700 leading-relaxed">
                  Join thousands of satisfied users worldwide. We're committed to providing a safe and reliable earning experience.
                </p>
              </div>
            </div>
          </div>

          {/* How We Work Section */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How We Work</h2>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                Novexcash partners with businesses and advertisers who need users to complete various online tasks. These tasks include watching promotional videos, completing surveys, testing applications, data entry, and participating in marketing campaigns. When you complete these tasks, you earn money that can be withdrawn through various payment methods.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our platform serves as an introduction to the broader Novexcash ecosystem, where registered users can access a wide range of earning opportunities. We've built a reputation for reliability, transparency, and user satisfaction, making us one of the most trusted names in online earning.
              </p>
            </div>
          </div>

          {/* Get Started Today Section */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl shadow-2xl p-8 md:p-12 text-white text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Started Today</h2>
              <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto leading-relaxed">
                Whether you're looking to supplement your income, save for a special purchase, or build a flexible work-from-home career, Novexcash provides the tools and opportunities you need. Join our community today and start your journey toward financial freedom.
              </p>
              <CTAButton text="Join Novexcash Now" className="bg-white text-primary-600 hover:bg-gray-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Trusted by Thousands Worldwide</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-3">50K+</div>
              <div className="text-gray-300 font-medium">Active Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-3">$2M+</div>
              <div className="text-gray-300 font-medium">Paid Out</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-3">150+</div>
              <div className="text-gray-300 font-medium">Countries</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-3">24/7</div>
              <div className="text-gray-300 font-medium">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
