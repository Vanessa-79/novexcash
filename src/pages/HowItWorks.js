import React from "react";
import CTAButton from "../components/CTAButton";

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 px-4 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary-400 bg-primary-950/50 px-4 py-2 rounded-full border border-primary-800">
              Getting Started
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            How It Works
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
            Start your earning journey in four simple steps. No experience
            required, no stress, just you and your smartphone.
          </p>
        </div>
      </section>

      {/* Step by Step Guide */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Step 1 */}
          <div className="mb-24 relative">
            <div className="flex flex-col md:flex-row items-start gap-12">
              <div className="flex-shrink-0 relative">
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl shadow-primary-600/20 border border-primary-500/20">
                  01
                </div>
                <div className="hidden md:block absolute left-10 top-20 w-0.5 h-32 bg-gradient-to-b from-primary-300 to-transparent"></div>
              </div>
              <div className="flex-grow bg-white p-10 rounded-2xl shadow-lg shadow-slate-200 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-3xl font-bold mb-5 text-slate-900">
                  Create Your Account
                </h2>
                <p className="text-slate-600 text-lg mb-4 leading-relaxed">
                  Getting started takes less than two minutes. Click "Join Now"
                  and complete our streamlined registration form with your name,
                  email, and a secure password.
                </p>
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-r">
                  <p className="text-slate-700 font-medium">
                    <span className="text-amber-700 font-semibold">
                      Important:
                    </span>{" "}
                    No credit card or bank details required. Start earning
                    immediately after activation.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Country-specific activation details provided",
                    "No credit card required",
                    "Instant account activation",
                    "Secure email verification",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
                <CTAButton text="Create Account Now" />
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="mb-24 relative">
            <div className="flex flex-col md:flex-row-reverse items-start gap-12">
              <div className="flex-shrink-0 relative">
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl shadow-primary-600/20 border border-primary-500/20">
                  02
                </div>
                <div className="hidden md:block absolute right-10 top-20 w-0.5 h-32 bg-gradient-to-b from-primary-300 to-transparent"></div>
              </div>
              <div className="flex-grow bg-white p-10 rounded-2xl shadow-lg shadow-slate-200 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-3xl font-bold mb-5 text-slate-900">
                  Explore Available Tasks
                </h2>
                <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                  Access your personalized dashboard featuring diverse earning
                  opportunities. Browse categories to find tasks that match your
                  interests and schedule.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      icon: "🎥",
                      title: "Video Watching",
                      desc: "Watch short videos and earn instantly from each view",
                    },
                    {
                      icon: "📝",
                      title: "Surveys & Trivia",
                      desc: "Complete surveys and answer questions. Each correct answer earns money",
                    },
                    {
                      icon: "🎵",
                      title: "Music Listening",
                      desc: "Listen to music and earn money from each song you complete",
                    },
                    {
                      icon: "👆",
                      title: "Ad Clicking",
                      desc: "Click advertisements and earn instantly from each interaction",
                    },
                  ].map((task, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-slate-50 to-white p-5 rounded-xl border border-slate-200 hover:border-primary-300 hover:shadow-md transition-all duration-200"
                    >
                      <div className="text-3xl mb-3">{task.icon}</div>
                      <h3 className="font-bold text-slate-900 mb-2 text-lg">
                        {task.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {task.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Each task displays payment amount and estimated completion
                  time, helping you choose opportunities that fit your
                  preferences.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="mb-24 relative">
            <div className="flex flex-col md:flex-row items-start gap-12">
              <div className="flex-shrink-0 relative">
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl shadow-primary-600/20 border border-primary-500/20">
                  03
                </div>
                <div className="hidden md:block absolute left-10 top-20 w-0.5 h-32 bg-gradient-to-b from-primary-300 to-transparent"></div>
              </div>
              <div className="flex-grow bg-white p-10 rounded-2xl shadow-lg shadow-slate-200 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-3xl font-bold mb-5 text-slate-900">
                  Complete Tasks and Earn
                </h2>
                <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                  Select tasks and follow straightforward instructions. Most
                  tasks complete in minutes with immediate rewards.
                </p>
                <div className="space-y-5 mb-8">
                  {[
                    {
                      title: "Clear Instructions",
                      desc: "Every task includes detailed, easy-to-follow guidelines",
                    },
                    {
                      title: "Instant Verification",
                      desc: "Automated verification system processes completions immediately",
                    },
                    {
                      title: "Immediate Payment",
                      desc: "Earnings credited to your balance in real-time",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary-50 to-transparent border-l-4 border-primary-500"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-lg flex items-center justify-center font-bold">
                        ✓
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1 text-lg">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Work at your own pace. Some users complete dozens of tasks
                  daily, while others prefer a more relaxed schedule. The choice
                  is entirely yours.
                </p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="mb-20 relative">
            <div className="flex flex-col md:flex-row-reverse items-start gap-12">
              <div className="flex-shrink-0 relative">
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl shadow-primary-600/20 border border-primary-500/20">
                  04
                </div>
              </div>
              <div className="flex-grow bg-white p-10 rounded-2xl shadow-lg shadow-slate-200 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-3xl font-bold mb-5 text-slate-900">
                  Withdraw Your Earnings
                </h2>
                <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                  Ready to cash out? Navigate to your dashboard's withdrawal
                  section and choose from multiple convenient payment methods.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                  {[
                    {
                      emoji: "💳",
                      title: "Mobile Money",
                      desc: "Direct transfer to your mobile money account",
                    },
                    {
                      emoji: "📱",
                      title: "PayPal",
                      desc: "PayPal, Skrill, and other e-wallets",
                    },
                    {
                      emoji: "🎁",
                      title: "Gift Cards",
                      desc: "Amazon, Google Play, and more",
                    },
                  ].map((method, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl text-center border border-slate-200 hover:border-primary-300 hover:shadow-md transition-all duration-200"
                    >
                      <div className="text-4xl mb-3">{method.emoji}</div>
                      <h3 className="font-bold text-slate-900 mb-2">
                        {method.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {method.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 text-lg mb-4 leading-relaxed">
                  Withdrawals process within 24 hours. Simply enter your amount,
                  select your payment method, and confirm.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r">
                  <p className="text-slate-700">
                    <span className="font-semibold text-blue-700">
                      Pro Tip:
                    </span>{" "}
                    Weekly withdrawals help maximize your earning potential and
                    maintain steady income flow.Though, you can withdraw as often
                    as you like!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pro Tips Section */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-10 rounded-2xl mb-16 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-8 text-white text-center">
                Maximize Your Earnings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Check Daily",
                    desc: "New tasks added regularly. Daily checks reveal the best opportunities.",
                  },
                  {
                    title: "Complete Challenges",
                    desc: "Join daily and weekly challenges for bonus rewards and extra earnings.",
                  },
                  {
                    title: "Quick Response",
                    desc: "Respond promptly to tasks to maximize your earning potential.",
                  },
                  {
                    title: "Stay Active",
                    desc: "Regular activity unlocks higher-paying tasks and exclusive opportunities.",
                  },
                ].map((tip, idx) => (
                  <div
                    key={idx}
                    className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-200"
                  >
                    <h3 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
                      <span className="text-primary-400">#</span>
                      {tip.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white p-12 rounded-2xl shadow-2xl shadow-primary-900/30 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                Ready to Start Earning?
              </h2>
              <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto leading-relaxed font-light">
                Join thousands of users already making money online. Get started
                in minutes and see your first earnings today.
              </p>
              <CTAButton
                text="Join Novexcash Now"
                className="bg-white text-primary-700 hover:bg-slate-50 shadow-xl hover:shadow-2xl transition-all duration-200 font-semibold px-8 py-4 text-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
