import { motion } from 'framer-motion';
import { Heart, Globe, Users, Target, Zap, Award } from 'lucide-react';

export default function MissionPage() {
  const missionStatements = [
    {
      icon: Heart,
      title: "Compassion in Action",
      description: "We believe that everyone has the desire to help others, but often lacks the time or resources. Our platform makes giving effortless by integrating it into your daily life.",
      color: "from-primary/20 to-blue-500/20"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "We're building bridges between conscious consumers and causes worldwide, ensuring that your contributions reach those who need them most, regardless of geography.",
      color: "from-accent/20 to-cyan-500/20"
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "We're not just facilitating donations—we're building a movement of people who believe in the power of collective action to create meaningful change.",
      color: "from-success/20 to-green-500/20"
    },
    {
      icon: Target,
      title: "Transparency & Trust",
      description: "Every dollar you contribute through our platform is tracked and reported. We believe in complete transparency so you can see exactly how your giving creates impact.",
      color: "from-warning/20 to-amber-500/20"
    }
  ];

  const donationFlow = [
    { step: 1, title: "You Shop", description: "Browse our partner stores and make purchases you would normally make" },
    { step: 2, title: "We Earn", description: "Our partners pay us a commission for referring customers" },
    { step: 3, title: "You Choose", description: "Select which causes you want to support with your purchases" },
    { step: 4, title: "We Donate", description: "We convert commissions into direct donations to your chosen causes" },
    { step: 5, title: "You Track", description: "Monitor your impact through our real-time dashboard" }
  ];

  const quotes = [
    {
      text: "We make a living by what we get, but we make a life by what we give.",
      author: "Winston Churchill"
    },
    {
      text: "No one has ever become poor by giving.",
      author: "Anne Frank"
    },
    {
      text: "We can't help everyone, but everyone can help someone.",
      author: "Ronald Reagan"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video background placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-accent/40 animate-gradient" />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, -150],
                opacity: [0, 1, 0],
                x: [null, (Math.random() - 0.5) * 100],
              }}
              transition={{
                duration: Math.random() * 12 + 12,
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
            <span className="text-white">Our</span>
            <br />
            <span className="gradient-text">Mission</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-inter"
          >
            To create a world where commerce and compassion work hand in hand — where every transaction 
            has the potential to heal, to educate, to empower, and to transform lives.
          </motion.p>
        </motion.div>
      </section>

      {/* Mission Banners */}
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
              <span className="gradient-text">Core Principles</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The foundational beliefs that guide everything we do
            </p>
          </motion.div>

          <div className="space-y-8">
            {missionStatements.map((mission, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className={`glass p-8 rounded-2xl relative overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${mission.color} opacity-30`}></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center flex-shrink-0">
                    <mission.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-poppins font-semibold mb-3">{mission.title}</h3>
                    <p className="text-gray-300 text-lg">{mission.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Flow Infographic */}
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
              How Your <span className="gradient-text">Giving</span> Flows
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A transparent process that ensures your contributions make maximum impact
            </p>
          </motion.div>

          <div className="relative">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {donationFlow.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative z-10 text-center mb-12 md:mb-0"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">{step.step}</span>
                  </div>
                  <h3 className="font-poppins font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-400 max-w-xs">{step.description}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Connecting lines */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="hidden md:block w-full h-0.5 bg-gradient-to-r from-primary via-accent to-primary"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Inspirational Quotes */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              Words of <span className="gradient-text">Wisdom</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Inspirational thoughts that guide our mission
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {quotes.map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-2xl text-center relative"
              >
                <div className="absolute top-4 left-4 text-6xl text-primary/10 font-serif">“</div>
                <p className="text-xl italic mb-6 relative z-10">{quote.text}</p>
                <p className="font-poppins font-medium">— {quote.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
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
            Join Our <span className="gradient-text">Mission</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Every purchase, every donation, every action creates ripples of change. 
            Start making an impact today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Browse Causes
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-glass"
            >
              Start Shopping
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
