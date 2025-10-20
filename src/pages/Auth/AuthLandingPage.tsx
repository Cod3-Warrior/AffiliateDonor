import { motion } from 'framer-motion';
import { Heart, Handshake, ArrowRight, Users, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthLandingPage() {
  const userTypes = [
    {
      id: 'donor',
      title: 'Sign Up as Donor',
      description: 'Individual supporters who want to make a difference through their purchases',
      icon: Heart,
      color: 'from-primary to-primary/80',
      features: [
        'Track your impact in real-time',
        'Support causes you care about',
        'Shop from ethical brands',
        'Build a giving history'
      ],
      signupLink: '/auth/donor/signup',
      loginLink: '/auth/donor/login'
    },
    {
      id: 'partner',
      title: 'Sign Up as Partner',
      description: 'Organizations, NGOs, and businesses that want to join our network',
      icon: Handshake,
      color: 'from-accent to-accent/80',
      features: [
        'Reach conscious consumers',
        'Get verified partner status',
        'Track contribution impact',
        'Join ethical commerce'
      ],
      signupLink: '/auth/partner/signup',
      loginLink: '/auth/partner/login'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-accent/30 animate-gradient" />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 1, 0],
                x: [null, (Math.random() - 0.5) * 50],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-6xl mx-auto px-6"
        >
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-poppins font-bold mb-6"
            >
              <span className="gradient-text">Join AffiliateDonor</span>
              <br />
              <span className="text-white">Choose Your Path</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-inter"
            >
              Whether you're an individual looking to make an impact through your purchases, 
              or an organization ready to join our ethical commerce network, we have a place for you.
            </motion.p>
          </div>

          {/* User Type Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {userTypes.map((userType, index) => {
              const Icon = userType.icon;
              
              return (
                <motion.div
                  key={userType.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                  whileHover={{ 
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                  className="group relative"
                >
                  <div className="glass-card rounded-3xl p-8 h-full relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${userType.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className={`w-20 h-20 bg-gradient-to-br ${userType.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>

                      {/* Title and Description */}
                      <h2 className="text-2xl font-poppins font-bold mb-4 text-white group-hover:text-primary transition-colors">
                        {userType.title}
                      </h2>
                      <p className="text-gray-400 mb-6 leading-relaxed">
                        {userType.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-3 mb-8">
                        {userType.features.map((feature, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 + index * 0.2 + idx * 0.1 }}
                            className="flex items-center gap-3 text-gray-300"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <Link to={userType.signupLink}>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full py-4 px-6 bg-gradient-to-r ${userType.color} text-white font-semibold rounded-xl flex items-center justify-center gap-3 hover:shadow-glow transition-all duration-300`}
                          >
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                          </motion.button>
                        </Link>
                        
                        <Link to={userType.loginLink}>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3 px-6 border border-white/20 text-gray-300 hover:text-white hover:border-white/40 font-medium rounded-xl transition-all duration-300"
                          >
                            Already have an account? Sign In
                          </motion.button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-center mt-16"
          >
            <div className="flex items-center justify-center gap-8 text-gray-400">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>10,000+ Active Donors</span>
              </div>
              <div className="hidden md:block w-1 h-1 bg-gray-600 rounded-full" />
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                <span>500+ Verified Partners</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
