import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Users, 
  Award, 
  Target,
  ChevronRight,
  Droplets,
  GraduationCap,
  Stethoscope,
  TreePine,
  Home,
  ShoppingBag,
  BarChart3,
  Activity
} from 'lucide-react';

export default function DonorDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [totalImpact, setTotalImpact] = useState(0);

  // Sample dashboard data
  const dashboardData = {
    totalDonated: 2847.50,
    thisMonth: 185.30,
    causesSupported: 8,
    impactScore: 4.8,
    streak: 23,
    badges: ['Water Hero', 'Education Champion', 'Monthly Giver'],
    recentDonations: [
      { id: 1, cause: 'Clean Water Initiative', amount: 25.50, date: '2025-10-18', impact: '5 days of clean water' },
      { id: 2, cause: 'Education for All', amount: 18.75, date: '2025-10-17', impact: '2 school meals provided' },
      { id: 3, cause: 'Medical Relief Fund', amount: 32.10, date: '2025-10-15', impact: '1 vaccination covered' },
      { id: 4, cause: 'Tree Planting Campaign', amount: 15.25, date: '2025-10-14', impact: '3 trees planted' }
    ],
    supportedCauses: [
      { id: 1, name: 'Clean Water Initiative', donated: 234.75, impact: '47 days of clean water', icon: Droplets, color: 'from-blue-500 to-cyan-500' },
      { id: 2, name: 'Education for All', donated: 189.50, impact: '38 school meals', icon: GraduationCap, color: 'from-purple-500 to-pink-500' },
      { id: 3, name: 'Medical Relief Fund', donated: 156.25, impact: '12 vaccinations', icon: Stethoscope, color: 'from-green-500 to-emerald-500' },
      { id: 4, name: 'Environmental Protection', donated: 98.40, impact: '24 trees planted', icon: TreePine, color: 'from-emerald-500 to-green-600' }
    ],
    monthlyTrend: [
      { month: 'Jun', amount: 145 },
      { month: 'Jul', amount: 198 },
      { month: 'Aug', amount: 167 },
      { month: 'Sep', amount: 223 },
      { month: 'Oct', amount: 185 }
    ]
  };

  // Animate total impact counter
  useEffect(() => {
    const timer = setInterval(() => {
      setTotalImpact(prev => {
        if (prev < dashboardData.totalDonated) {
          return Math.min(prev + 25, dashboardData.totalDonated);
        }
        return prev;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [dashboardData.totalDonated]);

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-poppins font-bold text-white mb-2">
                Welcome back, Alex! 
                <span className="ml-2">👋</span>
              </h1>
              <p className="text-gray-400">Your impact dashboard shows how you're changing the world, one purchase at a time.</p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent"
              >
                <option value="week" className="bg-gray-800 text-white">This Week</option>
                <option value="month" className="bg-gray-800 text-white">This Month</option>
                <option value="year" className="bg-gray-800 text-white">This Year</option>
              </select>
              <Link to="/impact-simulator" className="btn-primary">
                Impact Simulator
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { 
              title: 'Total Impact', 
              value: `$${totalImpact.toFixed(2)}`, 
              change: '+12.5%', 
              icon: Heart, 
              color: 'from-pink-500 to-rose-500',
              description: 'Lifetime donations'
            },
            { 
              title: 'This Month', 
              value: `$${dashboardData.thisMonth}`, 
              change: '+8.2%', 
              icon: TrendingUp, 
              color: 'from-green-500 to-emerald-500',
              description: 'Current month'
            },
            { 
              title: 'Causes Supported', 
              value: dashboardData.causesSupported, 
              change: '+2', 
              icon: Users, 
              color: 'from-blue-500 to-cyan-500',
              description: 'Active causes'
            },
            { 
              title: 'Impact Score', 
              value: dashboardData.impactScore, 
              change: '+0.3', 
              icon: Award, 
              color: 'from-yellow-500 to-orange-500',
              description: 'Community rating'
            }
          ].map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-400 font-medium">{metric.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{metric.value}</h3>
              <p className="text-gray-400 text-sm mb-1">{metric.title}</p>
              <p className="text-gray-500 text-xs">{metric.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Monthly Trend Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-semibold text-white">Donation Trend</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <BarChart3 className="w-4 h-4" />
                  Monthly Overview
                </div>
              </div>
              
              <div className="flex items-end justify-between h-48 gap-4">
                {dashboardData.monthlyTrend.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.amount / 250) * 100}%` }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className="w-full bg-gradient-to-t from-accent to-primary rounded-t-lg mb-2 min-h-[20px]"
                    />
                    <span className="text-xs text-gray-400 mb-1">{data.month}</span>
                    <span className="text-xs text-white font-medium">${data.amount}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Donations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-semibold text-white">Recent Donations</h2>
                <Link to="/donations/history" className="text-accent hover:text-primary transition-colors text-sm flex items-center gap-1">
                  View all <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {dashboardData.recentDonations.map((donation, index) => (
                  <motion.div
                    key={donation.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                        <Heart className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{donation.cause}</h3>
                        <p className="text-sm text-gray-400">{donation.impact}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-white">${donation.amount}</p>
                      <p className="text-xs text-gray-400">{donation.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Achievement Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Achievement Badges</h2>
              
              <div className="space-y-4">
                {dashboardData.badges.map((badge, index) => (
                  <motion.div
                    key={badge}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl border border-yellow-500/30"
                  >
                    <Award className="w-6 h-6 text-yellow-400" />
                    <span className="text-white font-medium">{badge}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-accent/10 rounded-xl border border-accent/20">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-accent" />
                  <span className="text-accent font-medium">Current Streak</span>
                </div>
                <p className="text-2xl font-bold text-white">{dashboardData.streak} days</p>
                <p className="text-gray-400 text-sm">Keep up the amazing work!</p>
              </div>
            </motion.div>

            {/* Supported Causes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-semibold text-white">Your Causes</h2>
                <Link to="/causes" className="text-accent hover:text-primary transition-colors text-sm flex items-center gap-1">
                  Manage <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {dashboardData.supportedCauses.map((cause, index) => (
                  <motion.div
                    key={cause.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${cause.color} flex items-center justify-center flex-shrink-0`}>
                        <cause.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-white text-sm mb-1">{cause.name}</h3>
                        <p className="text-xs text-gray-400 mb-2">{cause.impact}</p>
                        <p className="text-sm font-semibold text-accent">${cause.donated}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Quick Actions</h2>
              
              <div className="space-y-3">
                {[
                  { icon: ShoppingBag, text: 'Shop & Donate', href: '/shop', color: 'from-blue-500 to-cyan-500' },
                  { icon: Heart, text: 'Browse Causes', href: '/causes', color: 'from-pink-500 to-rose-500' },
                  { icon: Activity, text: 'Impact Simulator', href: '/impact-simulator', color: 'from-purple-500 to-pink-500' },
                  { icon: Home, text: 'Account Settings', href: '/donor/settings', color: 'from-green-500 to-emerald-500' }
                ].map((action, index) => (
                  <Link
                    key={action.text}
                    to={action.href}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white group-hover:text-accent transition-colors">{action.text}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-accent transition-colors" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
