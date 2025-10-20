import { motion } from 'framer-motion';
import { Users, Target, Heart, Globe, Award, Zap } from 'lucide-react';

export default function AboutUsPage() {
  const milestones = [
    { year: "2020", event: "Founded with a mission to make giving effortless" },
    { year: "2021", event: "Launched with 50 partner brands" },
    { year: "2022", event: "Reached $1M in donations generated" },
    { year: "2023", event: "Expanded to 120+ countries worldwide" },
    { year: "2024", event: "Partnered with 500+ ethical brands" },
    { year: "2025", event: "Launched impact tracking dashboard" }
  ];

  const teamMembers = [
    { name: "Alex Morgan", role: "Founder & CEO", image: "" },
    { name: "Taylor Kim", role: "Head of Partnerships", image: "" },
    { name: "Jordan Smith", role: "Impact Director", image: "" },
    { name: "Casey Lee", role: "Tech Lead", image: "" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We believe in the power of empathy to drive meaningful change."
    },
    {
      icon: Target,
      title: "Transparency",
      description: "Every donation is tracked and reported with complete honesty."
    },
    {
      icon: Users,
      title: "Community",
      description: "We're building a movement of conscious consumers."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Our reach extends to communities worldwide."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Cinematic Header */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video background placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-accent/30 animate-gradient" />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, -200],
                opacity: [0, 1, 0],
                x: [null, (Math.random() - 0.5) * 100],
              }}
              transition={{
                duration: Math.random() * 15 + 15,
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
            <span className="gradient-text">Our Story</span>
            <br />
            <span className="text-white">Making Giving Effortless</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto mb-12 font-inter"
          >
            We believe that everyone wants to make a positive impact, but often lacks the time or resources. 
            AffiliateDonor bridges that gap by making charitable giving part of your everyday life.
          </motion.p>
        </motion.div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
              <span className="gradient-text">Driven by Purpose</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Our mission is to create a world where every purchase contributes to positive change, 
              making conscious giving accessible to everyone.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-poppins font-semibold mb-4">Our Vision</h3>
              <p className="text-gray-300 mb-6">
                We envision a future where commerce and compassion work hand in hand. 
                Where every transaction has the potential to heal, to educate, to empower.
              </p>
              <p className="text-gray-300">
                AffiliateDonor is more than a platform—it's a movement toward conscious consumption 
                and collective impact.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-lg mb-1">{value.title}</h4>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Milestones in our mission to transform conscious commerce
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary to-accent"></div>
            
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`mb-12 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="inline-block glass p-6 rounded-2xl">
                    <div className="text-accent font-poppins font-bold text-lg mb-2">{milestone.year}</div>
                    <p className="text-white">{milestone.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              The <span className="gradient-text">People</span> Behind the Mission
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A passionate team dedicated to creating positive change through technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass p-6 rounded-2xl text-center group"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                <h3 className="font-poppins font-semibold text-lg">{member.name}</h3>
                <p className="text-gray-400 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Heart, value: "$2.5M+", label: "Donated to Causes", color: "text-primary" },
              { icon: Users, value: "50K+", label: "Active Users", color: "text-accent" },
              { icon: Globe, value: "120+", label: "Countries Reached", color: "text-success" },
              { icon: Award, value: "500+", label: "Partner Brands", color: "text-warning" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="glass p-8 rounded-2xl"
              >
                <div className={`w-16 h-16 ${stat.color} mx-auto mb-4 flex items-center justify-center`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold font-poppins mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
