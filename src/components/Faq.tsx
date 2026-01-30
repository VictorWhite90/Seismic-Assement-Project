'use client';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Do I get a personal warehouse address?',
    answer: 'No. All packages are received at our shared overseas warehouse and processed securely.',
  },
  {
    question: 'Do you handle customs fees?',
    answer: 'Customs duties are determined by Nigerian customs and are not controlled by us.',
  },
  {
    question: 'Can I shop from any international store?',
    answer: 'Yes, as long as the store can ship to our warehouse location.',
  },
  {
    question: 'Can I track my package?',
    answer: "Yes. You'll receive tracking updates from warehouse to delivery.",
  },
  {
    question: 'What if my item is damaged?',
    answer: 'Optional insurance is available for eligible shipments.',
  },
];

export default function FAQSection() {
  return (
    <section className="w-full py-16 px-4 bg-white">
      <div className="max-w-[1264px] mx-auto">
        <div className="flex justify-center mb-6">
          <span className="inline-block px-4 py-1.5 bg-[#D1FFFB] text-[#006F66] text-sm font-medium rounded-full">
            Built for You
          </span>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-[40px] font-bold text-black mb-4">FAQs</h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Focused on your needs, our team delivers solutions to ensure
            adequate and secure buy and ship to Nigeria.
          </p>
        </div>

        <div className="max-w-[1000px] mx-auto space-y-4 mb-16">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="grid grid-cols-2 gap-8 px-8 py-8 rounded-xl bg-[#EDEDED]"
            >
              <div className="font-semibold text-black">{faq.question}</div>
              <div className="text-gray-600 text-sm leading-relaxed">{faq.answer}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-xl font-semibold text-black mb-2">
            Still have a question?
          </h3>
          <p className="text-gray-600 text-sm mb-6">Reach out to our support team.</p>
          <button
            onClick={() => {
              const el = document.getElementById('support');
              if (el) {
                window.scrollTo({
                  top: el.getBoundingClientRect().top + window.scrollY - 80,
                  behavior: 'smooth',
                });
              }
            }}
            className="px-6 py-3 border border-gray-900 rounded-full text-black font-semibold hover:bg-gray-50 transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
