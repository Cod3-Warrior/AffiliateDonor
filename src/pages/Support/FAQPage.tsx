import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does AffiliateDonor generate donations from my purchases?",
      answer: "We partner with ethical retailers who pay us a commission when you make purchases through our platform. We then convert 100% of these commissions into donations to the causes you select. There's no extra cost to you - you simply shop through our links instead of directly on retailer websites."
    },
    {
      question: "Are my donations tax deductible?",
      answer: "Yes, all donations made through AffiliateDonor are tax deductible. We provide detailed receipts for every donation that you can use for tax purposes. Our platform is registered as a 501(c)(3) nonprofit organization."
    },
    {
      question: "How much of my purchase goes to charity?",
      answer: "The amount varies by retailer, typically ranging from 1% to 10% of your purchase price. We always show you exactly how much each purchase contributes to your selected cause before you complete your transaction."
    },
    {
      question: "Can I choose which causes to support?",
      answer: "Absolutely! You can select from hundreds of verified causes across categories like education, healthcare, environmental protection, and social justice. You can also change your selected causes at any time through your dashboard."
    },
    {
      question: "How do I know my donations are making a real impact?",
      answer: "We provide real-time impact tracking through your dashboard, showing exactly where your donations go and the stories of those who benefit. We only partner with verified organizations that provide regular impact reports."
    },
    {
      question: "Is there a minimum donation amount?",
      answer: "No minimum donation amount is required. Even small contributions from everyday purchases add up to create significant impact over time. You can also make direct donations of any amount through our platform."
    },
    {
      question: "How do I track my impact?",
      answer: "Your impact dashboard shows real-time updates on donations generated from your purchases, the causes you've supported, and the measurable outcomes of your contributions. You'll also receive monthly impact reports via email."
    },
    {
      question: "What if I want to make a direct donation?",
      answer: "You can make direct donations at any time through our platform using credit card, debit card, or cryptocurrency. These donations go directly to your selected causes with no processing fees deducted."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-accent/20 animate-gradient" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <HelpCircle className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium">Frequently Asked Questions</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl md:text-6xl font-poppins font-bold mb-6"
          >
            <span className="gradient-text">Questions?</span>
            <br />
            <span className="text-white">We Have Answers</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto mb-12 font-inter"
          >
            Find answers to common questions about using AffiliateDonor and maximizing your impact.
          </motion.p>
        </motion.div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 px-6 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <h2 className="text-lg font-poppins font-medium">{faq.question}</h2>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-400 transition-transform ${openQuestion === index ? 'rotate-180' : ''}`} 
                  />
                </button>
                
                {openQuestion === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-300 pl-2">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
          
          {/* Still need help */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass rounded-2xl p-8 mt-12 text-center"
          >
            <h3 className="text-2xl font-poppins font-semibold mb-4">Still have questions?</h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Our support team is here to help you make the most of your giving journey.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Contact Support
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
