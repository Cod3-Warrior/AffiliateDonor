import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Users, Target, Calendar, Share2, ChevronLeft, CreditCard, Wallet, Bitcoin } from 'lucide-react';
import { useState } from 'react';

export default function CauseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [donationAmount, setDonationAmount] = useState('50');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showDonationModal, setShowDonationModal] = useState(false);

  // Mock data - in real app, fetch based on id
  const cause = {
    id: '1',
    title: 'Clean Water for Villages',
    description: 'Providing clean water access to remote villages in developing countries. Our mission is to ensure that every person has access to clean, safe drinking water. We work with local communities to build sustainable water infrastructure that will serve generations to come.',
    longDescription: `Access to clean water is a fundamental human right, yet millions of people around the world lack this basic necessity. Our Clean Water for Villages initiative focuses on providing sustainable water solutions to remote communities in developing countries.

We work directly with local communities to:
• Build wells and water purification systems
• Train local technicians for maintenance
• Educate communities about water conservation
• Implement rainwater harvesting systems
• Create community-managed water committees

Since our inception, we've helped over 50,000 people gain access to clean water, reducing waterborne diseases by 80% in the communities we serve. Your donation directly funds the construction of wells, purchase of purification equipment, and training of local technicians.`,
    category: 'Health',
    raised: 45000,
    goal: 100000,
    supporters: 234,
    daysLeft: 45,
    image: '/api/placeholder/800/400',
    updates: [
      { date: '2024-01-15', title: 'New well completed in Village A', description: 'Successfully completed construction of a new well serving 500 families.' },
      { date: '2024-01-10', title: 'Training program launched', description: 'Started training 20 local technicians in water system maintenance.' },
      { date: '2024-01-05', title: 'Partnership announced', description: 'Partnered with local NGO to expand our reach to 5 new villages.' }
    ]
  };

  const progress = (cause.raised / cause.goal) * 100;

  const predefinedAmounts = ['25', '50', '100', '250', '500'];
  const paymentMethods = [
    { id: 'card', label: 'Credit Card', icon: CreditCard },
    { id: 'paypal', label: 'PayPal', icon: Wallet },
    { id: 'crypto', label: 'Crypto', icon: Bitcoin }
  ];

  const handleDonate = () => {
    setShowDonationModal(true);
  };

  const processDonation = () => {
    // In real app, process payment
    alert(`Thank you for your $${donationAmount} donation via ${paymentMethod}!`);
    setShowDonationModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
        <img
          src={cause.image}
          alt={cause.title}
          className="w-full h-full object-cover"
        />
        
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/causes')}
          className="absolute top-24 left-6 z-20 flex items-center gap-2 px-4 py-2 glass rounded-lg"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back to Causes</span>
        </motion.button>

        {/* Share Button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-24 right-6 z-20 p-3 glass rounded-lg"
        >
          <Share2 className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-dark rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">
                  {cause.category}
                </span>
                <span className="text-gray-400 text-sm">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {cause.daysLeft} days left
                </span>
              </div>

              <h1 className="text-4xl font-poppins font-bold mb-4">{cause.title}</h1>
              <p className="text-gray-300 text-lg mb-6">{cause.description}</p>

              {/* Progress Section */}
              <div className="space-y-4 p-6 bg-white/5 rounded-xl">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-3xl font-bold gradient-text">
                      ${cause.raised.toLocaleString()}
                    </div>
                    <div className="text-gray-400">raised of ${cause.goal.toLocaleString()} goal</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{progress.toFixed(0)}%</div>
                    <div className="text-gray-400">completed</div>
                  </div>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Users className="w-5 h-5" />
                  <span>{cause.supporters} supporters</span>
                </div>
              </div>
            </motion.div>

            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-dark rounded-2xl p-8"
            >
              <h2 className="text-2xl font-poppins font-bold mb-4">About This Cause</h2>
              <div className="prose prose-invert max-w-none">
                {cause.longDescription.split('\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-300 mb-4 whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Updates Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-dark rounded-2xl p-8"
            >
              <h2 className="text-2xl font-poppins font-bold mb-6">Recent Updates</h2>
              <div className="space-y-4">
                {cause.updates.map((update, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="border-l-2 border-accent pl-4"
                  >
                    <div className="text-sm text-gray-400 mb-1">{update.date}</div>
                    <h3 className="font-semibold mb-1">{update.title}</h3>
                    <p className="text-gray-400 text-sm">{update.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Donation Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-dark rounded-2xl p-6 sticky top-24"
            >
              <h3 className="text-xl font-poppins font-bold mb-4">Make a Donation</h3>
              
              {/* Amount Selection */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-3 gap-2">
                  {predefinedAmounts.map((amount) => (
                    <motion.button
                      key={amount}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setDonationAmount(amount)}
                      className={`py-2 rounded-lg font-medium transition-all ${
                        donationAmount === amount
                          ? 'bg-gradient-to-r from-primary to-accent text-white'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      ${amount}
                    </motion.button>
                  ))}
                </div>
                <input
                  type="number"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  placeholder="Custom amount"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              {/* Payment Methods */}
              <div className="space-y-2 mb-6">
                {paymentMethods.map((method) => (
                  <motion.button
                    key={method.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      paymentMethod === method.id
                        ? 'bg-white/20 border border-accent'
                        : 'bg-white/10 border border-white/10 hover:bg-white/15'
                    }`}
                  >
                    <method.icon className="w-5 h-5" />
                    <span>{method.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Donate Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDonate}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5" />
                Donate ${donationAmount}
              </motion.button>

              {/* Impact Message */}
              <p className="text-center text-gray-400 text-sm mt-4">
                Your donation will help provide clean water to families in need
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Donation Modal */}
      {showDonationModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowDonationModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-surface rounded-2xl p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-poppins font-bold mb-4">Confirm Donation</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">Amount:</span>
                <span className="font-bold">${donationAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Method:</span>
                <span className="font-bold capitalize">{paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Cause:</span>
                <span className="font-bold">{cause.title}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowDonationModal(false)}
                className="flex-1 px-4 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={processDonation}
                className="flex-1 btn-primary"
              >
                Confirm Donation
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
