import { motion, useInView } from 'framer-motion';
import { Heart, Globe, Users, Mail, Github, Twitter, Linkedin } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepValue = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Footer() {

  const footerLinks = [
    {
      title: 'Platform',
      links: [
        { label: 'How It Works', path: '/how-it-works' },
        { label: 'Browse Causes', path: '/causes' },
        { label: 'Shop & Donate', path: '/shop' },
        { label: 'Impact Dashboard', path: '/dashboard' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Our Mission', path: '/mission' },
        { label: 'Partners', path: '/partners' },
        { label: 'Blog', path: '/blog' },
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', path: '/support/help' },
        { label: 'Contact Us', path: '/support/contact' },
        { label: 'FAQs', path: '/support/faq' },
        { label: 'Terms & Privacy', path: '/support/legal' },
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-surface border-t border-white/10 mt-24">
      {/* Impact Stats Banner */}
      <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-8 text-center"
          >
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-accent animate-pulse-slow" />
              <span className="text-2xl font-bold">
                <AnimatedCounter prefix="$" value={124000} suffix="+" />
              </span>
              <span className="text-gray-400">Donated via AffiliateDonor</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary animate-spin-slow" />
              <span className="text-xl font-semibold">🌍</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-success" />
              <span className="text-2xl font-bold">
                <AnimatedCounter value={5000} suffix="+" />
              </span>
              <span className="text-gray-400">Active Contributors</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="font-poppins font-bold text-xl gradient-text">
                AffiliateDonor
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Making giving effortless through conscious shopping and direct donations.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="font-poppins font-semibold text-white">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 pt-12 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-poppins font-semibold text-white mb-2">
                Stay Updated on Our Impact
              </h3>
              <p className="text-gray-400 text-sm">
                Get weekly updates on causes, new partners, and impact stories.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} AffiliateDonor. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm">
            Built with <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block text-accent"
            >💙</motion.span> to make giving effortless
          </p>
        </div>
      </div>

    </footer>
  );
}
