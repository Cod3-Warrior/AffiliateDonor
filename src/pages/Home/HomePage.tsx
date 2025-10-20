import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { ArrowRight, ShoppingBag, Heart, TrendingUp, Users, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroSection = lazy(() => import('./HeroSection'));

function FeatureCard({ icon: Icon, title, description, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass p-8 rounded-2xl group"
    >
      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-poppins font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </motion.div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: ShoppingBag,
      title: "Shop with Purpose",
      description: "Every purchase through our affiliate partners generates donations for your chosen cause."
    },
    {
      icon: Heart,
      title: "Direct Impact",
      description: "Make direct donations via card, crypto, or digital wallets with full transparency."
    },
    {
      icon: TrendingUp,
      title: "Track Your Impact",
      description: "See real-time updates on how your contributions are making a difference."
    }
  ];

  const impactNumbers = [
    { value: "$2.5M+", label: "Total Donated", icon: Heart },
    { value: "50K+", label: "Lives Changed", icon: Users },
    { value: "500+", label: "Partner Brands", icon: Target }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      }>
        <HeroSection />
      </Suspense>

      {/* Features Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto relative z-10"
        >
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-accent text-sm font-medium uppercase tracking-wider"
            >
              How It Works
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-poppins font-bold mt-4"
            >
              Three Ways to Make a <span className="gradient-text">Difference</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                {...feature}
                delay={index * 0.2}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Impact Section */}
      <section className="py-24 px-6 relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-poppins font-bold mb-6"
              >
                Your Impact,<br />
                <span className="gradient-text">Amplified</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-gray-400 text-lg mb-8"
              >
                Join a community of conscious consumers making real change. 
                Every action you take creates a ripple effect that transforms lives.
              </motion.p>
              <motion.button
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
                className="btn-primary inline-flex items-center gap-2"
              >
                View Your Dashboard
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {impactNumbers.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-6 rounded-xl flex items-center gap-4"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-7 h-7 text-accent" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold font-poppins">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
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
            Ready to Make a <span className="gradient-text">Difference</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Start your journey of conscious giving today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/causes')}
              className="btn-primary"
            >
              Browse Causes
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/shop')}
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
