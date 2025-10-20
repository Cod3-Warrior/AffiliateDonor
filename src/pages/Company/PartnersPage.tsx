import { motion } from 'framer-motion';
import { CheckCircle, Star, Award, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PartnersPage() {
  // Sample partner data
  const partners = [
    { name: "EcoRetail", category: "Eco-friendly Products", verified: true },
    { name: "TechForGood", category: "Electronics", verified: true },
    { name: "FashionForward", category: "Sustainable Fashion", verified: false },
    { name: "HomeEssentials", category: "Eco Home Goods", verified: true },
    { name: "BeautyPure", category: "Natural Beauty", verified: false },
    { name: "HealthFirst", category: "Wellness Products", verified: true },
    { name: "BookLovers", category: "Literature", verified: false },
    { name: "PetCare", category: "Animal Welfare", verified: true }
  ];

  const partnerBenefits = [
    {
      icon: Heart,
      title: "Shared Values",
      description: "Partner with a platform that aligns with your brand's ethical commitments"
    },
    {
      icon: ShoppingBag,
      title: "Expanded Reach",
      description: "Access a community of conscious consumers actively seeking your products"
    },
    {
      icon: Award,
      title: "Credibility Boost",
      description: "Verified partner status signals your commitment to social responsibility"
    },
    {
      icon: Star,
      title: "Impact Measurement",
      description: "Track how your products contribute to meaningful change in real-time"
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
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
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
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        >
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl font-poppins font-bold mb-6"
          >
            <span className="gradient-text">Our Partners</span>
            <br />
            <span className="text-white">Driving Change Together</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-inter"
          >
            We collaborate with ethical brands, NGOs, and organizations who share our vision 
            of making conscious giving accessible to everyone.
          </motion.p>
        </motion.div>
      </section>

      {/* Partner Categories */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              Partner <span className="gradient-text">Ecosystem</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A diverse network of organizations working together for positive impact
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Ethical Retailers", count: "120+", description: "Brands committed to sustainable practices" },
              { title: "NGOs & Charities", count: "80+", description: "Organizations creating real change" },
              { title: "Tech Innovators", count: "45+", description: "Platforms enabling conscious commerce" },
              { title: "Content Creators", count: "200+", description: "Influencers promoting positive impact" }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass p-6 rounded-2xl text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold font-poppins mb-2">{category.count}</div>
                <h3 className="font-poppins font-semibold text-lg mb-2">{category.title}</h3>
                <p className="text-gray-400 text-sm">{category.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Grid */}
      <section className="py-24 px-6 relative bg-gradient-to-b from-surface to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              <span className="gradient-text">Featured Partners</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Organizations making a difference through AffiliateDonor
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                className="glass p-6 rounded-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-white" />
                    </div>
                    {partner.verified && (
                      <div className="flex items-center gap-1 bg-success/20 px-2 py-1 rounded-full">
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span className="text-xs text-success font-medium">Verified</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-poppins font-semibold text-lg mb-2">{partner.name}</h3>
                  <p className="text-gray-400 text-sm">{partner.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              Why Partner With <span className="gradient-text">AffiliateDonor</span>?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Join a platform that amplifies your impact while growing your business
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {partnerBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: index % 2 === 0 ? 10 : -10 }}
                className="glass p-8 rounded-2xl flex items-start gap-6"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-xl mb-3">{benefit.title}</h3>
                  <p className="text-gray-300">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 animate-gradient" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            Become a <span className="gradient-text">Partner</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join our network of ethical brands and organizations making a positive impact. 
            Together, we can transform conscious commerce.
          </p>
          <Link to="/auth/partner/signup">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)"
              }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary relative overflow-hidden group"
            >
              <span className="relative z-10">Partner With Us</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
