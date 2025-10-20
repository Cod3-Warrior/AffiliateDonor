import { motion } from 'framer-motion';
import { Search, ChevronDown, HelpCircle, User, ShoppingBag, Heart, CreditCard, ExternalLink } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

export default function HelpCenterPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCategory, setOpenCategory] = useState<string | null>('getting-started');

  const categories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: HelpCircle,
      articles: [
        {
          id: '1',
          title: 'How to create an account',
          excerpt: 'Learn how to sign up and create your AffiliateDonor account'
        },
        {
          id: '2',
          title: 'Setting up your profile',
          excerpt: 'Customize your profile to track your impact effectively'
        },
        {
          id: '3',
          title: 'Choosing your first cause',
          excerpt: 'How to browse and select causes that matter to you'
        }
      ]
    },
    {
      id: 'shopping',
      title: 'Shopping & Donations',
      icon: ShoppingBag,
      articles: [
        {
          id: '4',
          title: 'How shopping generates donations',
          excerpt: 'Understanding the affiliate commission model',
          blogLink: '/blog/how-donations-work'
        },
        {
          id: '5',
          title: 'Tracking your impact', 
          excerpt: 'Using the dashboard to monitor your contributions',
          blogLink: '/blog/tracking-impact'
        },
        {
          id: '6',
          title: 'Supported retailers',
          excerpt: 'List of our ethical shopping partners',
          blogLink: '/blog/becoming-partner'
        }
      ]
    },
    {
      id: 'account',
      title: 'Account Management',
      icon: User,
      articles: [
        {
          id: '7',
          title: 'Updating your preferences',
          excerpt: 'How to change your cause selections and notification settings'
        },
        {
          id: '8',
          title: 'Privacy and data protection',
          excerpt: 'Understanding how we protect your personal information'
        },
        {
          id: '9',
          title: 'Deleting your account',
          excerpt: 'Steps to permanently remove your account'
        }
      ]
    },
    {
      id: 'payments',
      title: 'Payments & Billing',
      icon: CreditCard,
      articles: [
        {
          id: '10',
          title: 'How donations are processed',
          excerpt: 'Understanding our secure payment system'
        },
        {
          id: '11',
          title: 'Viewing donation history',
          excerpt: 'Accessing records of your past contributions'
        },
        {
          id: '12',
          title: 'Tax deductible donations',
          excerpt: 'Information about receipts and tax implications',
          blogLink: '/blog/refunds-policies'
        }
      ]
    }
  ];

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return categories;
    
    return categories.map(category => ({
      ...category,
      articles: category.articles.filter(article => 
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(category => category.articles.length > 0);
  }, [searchTerm]);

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
            <span className="gradient-text">Help Center</span>
            <br />
            <span className="text-white">How Can We Help?</span>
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

      {/* Search Bar */}
      <section className="px-6 mb-16">
        <div className="max-w-3xl mx-auto">
          <div className="glass rounded-2xl p-2 flex items-center">
            <Search className="w-5 h-5 text-gray-400 ml-4" />
            <input
              type="text"
              placeholder="Search help articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-4 px-4 bg-transparent text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          {filteredCategories.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-400 text-lg">No articles found matching your search.</p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredCategories.map((category) => {
                const isOpen = openCategory === category.id;
                const Icon = category.icon;
                
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass rounded-2xl overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenCategory(isOpen ? null : category.id)}
                      className="w-full flex items-center justify-between p-6 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <Icon className="w-6 h-6 text-primary" />
                        <h2 className="text-xl font-poppins font-semibold">{category.title}</h2>
                      </div>
                      <ChevronDown 
                        className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
                      />
                    </button>
                    
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6"
                      >
                        <div className="space-y-4 pl-10">
                          {category.articles.map((article) => {
                            const ArticleContent = (
                              <motion.div
                                key={article.id}
                                whileHover={{ x: 5, scale: 1.02 }}
                                className="p-4 glass rounded-xl cursor-pointer group transition-all duration-300 hover:bg-white/10"
                              >
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <h3 className="font-poppins font-medium text-white mb-2 group-hover:text-accent transition-colors">
                                      {article.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm">{article.excerpt}</p>
                                  </div>
                                  {(article as any).blogLink && (
                                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-accent transition-colors flex-shrink-0 ml-3 mt-1" />
                                  )}
                                </div>
                              </motion.div>
                            );

                            return (article as any).blogLink ? (
                              <Link to={(article as any).blogLink} key={article.id}>
                                {ArticleContent}
                              </Link>
                            ) : (
                              ArticleContent
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
