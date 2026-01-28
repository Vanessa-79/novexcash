import React from 'react';
import CTAButton from '../components/CTAButton';

const FAQ = () => {
  const faqs = [
    {
      question: "Why do I need to pay an activation fee to start earning?",
      answer: "The small, one-time activation fee is necessary to cover platform maintenance, secure advertiser connections, and ensure that only serious users access the premium task board, which guarantees higher payouts for all members."
    },
    {
      question: "How exactly do I earn money watching videos or chatting?",
      answer: "You earn money by providing genuine engagement for our advertisers. For videos, you help increase their view counts and engagement metrics. For chat, you provide social interaction for international users seeking conversation. All earnings are calculated per completed task or time spent."
    },
    {
      question: "How and when do I get paid?",
      answer: ". Most withdrawals are processed within 24 hours after you request them from your dashboard.you can withdraw your earnings using various payment methods such as PayPal, bank transfer, or mobile money, depending on your location. Simply go to your account dashboard, select the withdrawal option, choose your preferred payment method, and enter the amount you wish to withdraw."
    },
    {
      question: "Is Novexcash available in my country in Africa?",
      answer: "Novexcash is focused on most countries, specifically available in: Uganda, Kenya, Tanzania, Rwanda, Burundi, Nigeria, Ghana, Cameroon, Malawi, Zambia, Botswana, South Sudan, Congo,  South Africa,United States of America, United Kingdom and more. We are constantly working to expand our reach."
    },
    {
      question: "Are the tasks guaranteed, or can I run out of things to do?",
      answer: "We work with a large network of global advertisers, ensuring a continuous flow of tasks. While task volume can fluctuate, there is generally a wide variety of activities (videos, trivia, chat) available 24/7 to ensure consistent earning opportunities."
    },
    {
      question: "Is this a legitimate way to earn money online?",
      answer: "Yes. We act as a legitimate intermediary, connecting businesses that require online engagement with a network of active users. Your earnings are simply payment for the time and effort spent completing these advertising and engagement tasks."
    }
  ];

  const [openIndex, setOpenIndex] = React.useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-primary-100">
            Find answers to common questions about earning money online with Novexcash.
          </p>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-6 h-6 text-primary-600 flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5 pt-0">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Still Have Questions Section */}
          <div className="mt-16 bg-gradient-to-r from-primary-50 to-blue-50 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Still Have Questions?</h2>
            <p className="text-gray-700 mb-6">
              Can't find the answer you're looking for? Our support team is here to help you 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold inline-block"
              >
                Contact Support      
              </a>
              <CTAButton text="Join Novexcash Now" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Ready to Start Earning?</h2>
          <p className="text-gray-700 mb-8 text-lg">
            Join thousands of users who are already making money online with Novexcash.
          </p>
          <CTAButton text="Get Started Now " />
        </div>
      </section>
    </div>
  );
};

export default FAQ;
