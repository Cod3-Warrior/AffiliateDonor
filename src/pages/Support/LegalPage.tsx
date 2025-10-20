import { motion } from 'framer-motion';
import { useState } from 'react';

export default function LegalPage() {
  const [activeSection, setActiveSection] = useState('terms');

  const termsOfService = `
    <h2 className="text-2xl font-poppins font-semibold mb-6">Terms of Service</h2>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">1. Acceptance of Terms</h3>
    <p className="mb-6 text-gray-300">
      By accessing or using the AffiliateDonor platform, you agree to be bound by these Terms of Service 
      and all applicable laws and regulations. If you do not agree with any of these terms, you are 
      prohibited from using or accessing this site.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">2. Use of Service</h3>
    <p className="mb-6 text-gray-300">
      AffiliateDonor provides a platform that connects users with ethical retailers to generate donations 
      for charitable causes. We do not guarantee specific donation amounts or that all retailers will 
      continue participation in our program.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">3. User Accounts</h3>
    <p className="mb-6 text-gray-300">
      You are responsible for maintaining the confidentiality of your account and password. You agree 
      to accept responsibility for all activities that occur under your account.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">4. Intellectual Property</h3>
    <p className="mb-6 text-gray-300">
      All content on the AffiliateDonor platform, including text, graphics, logos, and software, is 
      the property of AffiliateDonor or its licensors and is protected by intellectual property laws.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">5. Limitation of Liability</h3>
    <p className="mb-6 text-gray-300">
      AffiliateDonor shall not be liable for any indirect, incidental, special, consequential or 
      punitive damages, including without limitation, loss of profits, data, use, goodwill, or other 
      intangible losses.
    </p>
  `;

  const privacyPolicy = `
    <h2 className="text-2xl font-poppins font-semibold mb-6">Privacy Policy</h2>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">1. Information We Collect</h3>
    <p className="mb-6 text-gray-300">
      We collect information you provide directly to us, such as when you create an account, make a 
      donation, or contact us for support. This includes your name, email address, and payment information.
    </p>
    <p className="mb-6 text-gray-300">
      We also collect information automatically when you use our services, including your IP address, 
      browser type, and usage data.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">2. How We Use Your Information</h3>
    <p className="mb-6 text-gray-300">
      We use your information to provide and improve our services, process donations, communicate with 
      you about your account and donations, and comply with legal obligations.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">3. Information Sharing</h3>
    <p className="mb-6 text-gray-300">
      We do not sell, trade, or rent your personal identification information to others. We may share 
      generic aggregated demographic information not linked to any personal identification information 
      regarding visitors and users with our business partners and trusted affiliates.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">4. Data Security</h3>
    <p className="mb-6 text-gray-300">
      We implement appropriate data collection, storage, and processing practices and security measures 
      to protect against unauthorized access, alteration, disclosure, or destruction of your personal 
      information.
    </p>
    
    <h3 className="text-xl font-poppins font-medium mb-4 mt-8">5. Your Rights</h3>
    <p className="mb-6 text-gray-300">
      You have the right to access, update, or delete your personal information at any time. You may 
      also opt out of certain communications or data processing activities.
    </p>
  `;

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
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl font-poppins font-bold mb-6"
          >
            <span className="gradient-text">Legal</span>
            <br />
            <span className="text-white">Terms & Privacy</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto mb-12 font-inter"
          >
            Our commitment to transparency and your privacy
          </motion.p>
        </motion.div>
      </section>

      {/* Legal Content */}
      <section className="py-12 px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Navigation Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/4"
            >
              <div className="glass rounded-2xl p-6 sticky top-24">
                <h3 className="font-poppins font-semibold mb-4">Legal Documents</h3>
                <nav className="space-y-2">
                  <button
                    onClick={() => setActiveSection('terms')}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeSection === 'terms' 
                        ? 'bg-primary text-white' 
                        : 'text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    Terms of Service
                  </button>
                  <button
                    onClick={() => setActiveSection('privacy')}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeSection === 'privacy' 
                        ? 'bg-primary text-white' 
                        : 'text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    Privacy Policy
                  </button>
                </nav>
              </div>
            </motion.div>
            
            {/* Content Area */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-3/4"
            >
              <div className="glass rounded-2xl p-8">
                {activeSection === 'terms' ? (
                  <div dangerouslySetInnerHTML={{ __html: termsOfService }} />
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: privacyPolicy }} />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
