
import { useState } from "react";
import ScrollAnimate from "../ScrollAnimate";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How does Lunexa's AI trading algorithm work?",
    answer:
      "Lunexa's AI trading algorithm uses a combination of machine learning models, natural language processing, and technical analysis to identify market trends and make trading decisions. It analyzes historical data, market sentiments, news events, and on-chain metrics to predict price movements and execute trades based on your predefined risk parameters and investment goals.",
  },
  {
    question: "Is my crypto safe with Lunexa?",
    answer:
      "Yes, your crypto assets remain in your own wallets or exchanges. Lunexa never takes custody of your funds - we simply connect to your exchanges via secure APIs to execute trades on your behalf. All API connections are encrypted end-to-end, and we implement multiple security measures including two-factor authentication, cold storage solutions, and regular security audits.",
  },
  {
    question: "What exchanges does Lunexa support?",
    answer:
      "Lunexa supports major exchanges including Binance, Coinbase Pro, Kraken, FTX, Bitfinex, and many others. We're continuously adding more exchange integrations based on user demand.",
  },
  {
    question: "Can I customize the trading strategies?",
    answer:
      "Absolutely! Lunexa offers both pre-configured AI strategies developed by our experts and fully customizable options. You can set your risk level, choose specific cryptocurrencies to trade, define entry and exit points, and determine position sizes. Our advanced users can even create their own custom trading rules.",
  },
  {
    question: "What if I'm new to crypto trading?",
    answer:
      "Lunexa is designed for both beginners and experienced traders. Our free tier provides educational resources, market insights, and a simulated trading environment to help you learn the basics without risking real money. Our intuitive interface and guided setup make it easy to get started, even if you're new to crypto.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Frequently Asked Questions</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Everything you need to know about Lunexa and how it can transform your crypto trading experience.
            </p>
          </div>
        </ScrollAnimate>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <ScrollAnimate key={index} delay={index * 100}>
              <div className="mb-5">
                <button
                  className={`w-full glassmorphic rounded-xl flex items-center justify-between p-5 text-left transition-all ${
                    activeIndex === index
                      ? "bg-secondary/30"
                      : "hover:bg-secondary/10"
                  }`}
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="text-lg">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 transform transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeIndex === index
                      ? "max-h-96 opacity-100 mt-2"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="p-5 glassmorphic rounded-xl">
                    <p className="opacity-80">{faq.answer}</p>
                  </div>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
