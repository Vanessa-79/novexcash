import React from 'react';
import CTAButton from '../components/CTAButton';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Start Earning Money Online Today
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
            Join thousands of users worldwide who are already making money
            through simple online tasks. No experience needed. Start earning in
            minutes.
          </p>
          <CTAButton text="JOIN NOW" />
          <p className="mt-4 text-primary-200">
            {" "}
            • Instant access • Start earning immediately
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in 5 simple steps and start earning today
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Step 1 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-primary-50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">
                  Sign Up
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Create your account in less than 2 minutes by tapping the Join now button
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>

            {/* Step 2 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-green-50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">
                  Activate Your Account
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Make a simple one-time payment fee according to your country to unlock all earning features.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>

            {/* Step 3 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">
                  Open Up Your Dashboard
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Browse through the plenty available tasks. Pick the ones that interest you and fit your schedule.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>

            {/* Step 4 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-100 to-orange-50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">
                  Complete & Earn
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Finish simple tasks like watching videos, completing surveys, ads clicking and many more. Get paid instantly.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>

            {/* Step 5 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-bold text-white">5</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">
                  Get Paid
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Withdraw your earnings through multiple payment methods. Fast, secure, and reliable payouts. NO credit cards or bank details needed when withdrawing.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Earn Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Ways You Can Earn
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Multiple opportunities to make money online
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">📺</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Watch Videos
              </h3>
              <p className="text-gray-700 mb-4">
                Earn money by watching short videos and promotional
                content.Videos are watched for only 20 to 30 seconds . Simple,
                passive income while you relax.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Ads Clicking
              </h3>
              <p className="text-gray-700 mb-4">
                View ads for the required duration and earn money for each
                click. A simple way to generate income while exploring new
                products and services.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Spin & Win
              </h3>
              <p className="text-gray-700 mb-4">
                Spin and Win offers members a chance to win big bonuses and cash
                prizes daily. Try your luck and boost your earnings with every
                spin.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Chat with international users
              </h3>
              <p className="text-gray-700 mb-4">
                Engage in conversations with users from around the world and get
                rewarded for your time. A fun and interactive way to earn money
                while making new friends.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">📚❓</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Trivia Quizzes
              </h3>
              <p className="text-gray-700 mb-4">
                Answer easy questions, learn something new and get paid for your
                knowledge. A fun way to boost your income while challenging your
                brain.No stress, just play and earn.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">👆⚡</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Fix Taps
              </h3>
              <p className="text-gray-700 mb-4">
                Here you tap the board according to your speed and accuracy to
                earn money. The more taps you make, the higher your earnings. A
                simple and addictive way to make money online.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🎧🎵</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Music Streaming
              </h3>
              <p className="text-gray-700 mb-4">
                Listen to your favorite tunes and get paid for it. Simply stream
                music tracks and earn money for every minute you listen. Enjoy
                your music while boosting your income.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-4xl mb-4">💰🎉</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Novexcash bonuses
              </h3>
              <p className="text-gray-700 mb-4">
                Earn extra cash through our exclusive Novexcash bonuses.
                Complete special tasks and challenges to unlock bonus rewards
                and increase your overall earnings.
              </p>
              <p className="text-primary-600 font-semibold"></p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            What Our Users Say
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Real stories from real earners
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">SN</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Sarah Nampijja
                  </h4>
                  <p className="text-sm text-gray-500">Uganda</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "I've been using Novexcash for 3 months now and I'm making
                around sh.100k-200k per week. The tasks are simple and the
                payouts are fast. This has been a game-changer for me!"
              </p>
              <div className="mt-4 text-yellow-500">★★★★★</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">JK</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">James Kumar</h4>
                  <p className="text-sm text-gray-500">India</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "As a student, this platform has been perfect for me. I can work
                whenever I have free time and the earnings help cover my
                expenses. I highly recommend to anyone looking for flexible
                income to trust Novexcash platform."
              </p>
              <div className="mt-4 text-yellow-500">★★★★★</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">MM</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Maria Mutoni</h4>
                  <p className="text-sm text-gray-500">Rwanda</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "I love how easy everything is. The interface is user-friendly
                and I've never had any issues with payments. I've earned over
                162000RWF in just 2 months. Thank you Novexcash!"
              </p>
              <div className="mt-4 text-yellow-500">★★★★★</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">DK</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">David Kasuku</h4>
                  <p className="text-sm text-gray-500">Uganda</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The variety of tasks keeps things interesting. I can choose
                what I want to do based on my mood and availability. The Spin
                and Win is just legit - I've made extra money from that too."
              </p>
              <div className="mt-4 text-yellow-500">★★★★★</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">AW</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Amina Williams
                  </h4>
                  <p className="text-sm text-gray-500">United Kingdom</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Perfect for stay-at-home parents like me. I can earn money
                while my kids are napping or at school. The platform is
                trustworthy and I've received all my payments on time."
              </p>
              <div className="mt-4 text-yellow-500">★★★★★</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">AC</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Achieng Carol</h4>
                  <p className="text-sm text-gray-500">Kenya</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "I've tried many online earning platforms, but Novexcash is by
                far the best. The tasks are legitimate, payments are quick, and
                customer support is responsive. 5 stars!"
              </p>
              <div className="mt-4 text-yellow-500">★★★★★</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Earning?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of users who are already making money online. Start
            your journey today and see your first earnings within hours.
          </p>
          <CTAButton
            text="Get Started Now "
            className="bg-white text-primary-600 hover:bg-gray-100"
          />
          <p className="mt-6 text-primary-200">
            • Instant access • Start earning immediately
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
