import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Handshake, 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShoppingBag, 
  Eye,
  ChevronRight,
  Award,
  Target,
  BarChart3,
  Activity,
  Settings,
  Plus,
  ExternalLink,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function PartnerDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [totalRevenue, setTotalRevenue] = useState(0);

  // Sample partner dashboard data
  const dashboardData = {
    organizationName: "EcoRetail Co.",
    verificationStatus: "verified",
    totalRevenue: 15847.25,
    thisMonth: 2234.50,
    totalDonations: 1584.73,
    productsListed: 47,
    views: 12453,
    conversions: 234,
    impactScore: 9.2,
    recentSales: [
      { id: 1, product: 'Eco-Friendly Water Bottle', amount: 29.99, donation: 3.00, date: '2025-10-18', buyer: 'Anonymous' },
      { id: 2, product: 'Organic Cotton T-Shirt', amount: 45.50, donation: 4.55, date: '2025-10-17', buyer: 'Anonymous' },
      { id: 3, product: 'Bamboo Phone Case', amount: 24.99, donation: 2.50, date: '2025-10-16', buyer: 'Anonymous' },
      { id: 4, product: 'Solar Power Bank', amount: 79.99, donation: 8.00, date: '2025-10-15', buyer: 'Anonymous' }
    ],
    topProducts: [
      { id: 1, name: 'Eco Water Bottle', sales: 156, revenue: 4674.44, views: 2847, conversionRate: 5.5 },
      { id: 2, name: 'Organic T-Shirt', sales: 89, revenue: 4049.50, views: 1956, conversionRate: 4.5 },
      { id: 3, name: 'Bamboo Case', sales: 203, revenue: 5074.97, views: 3421, conversionRate: 5.9 },
      { id: 4, name: 'Solar Power Bank', sales: 67, revenue: 5359.33, views: 1234, conversionRate: 5.4 }
    ],
    monthlyTrend: [
      { month: 'Jun', revenue: 1245, donations: 124 },
      { month: 'Jul', revenue: 1678, donations: 168 },
      { month: 'Aug', revenue: 1456, donations: 146 },
      { month: 'Sep', revenue: 1989, donations: 199 },
      { month: 'Oct', revenue: 2234, donations: 223 }
    ],
    impactMetrics: [
      { cause: 'Clean Water', donated: 445.23, impact: '89 days of clean water provided' },
      { cause: 'Education', donated: 334.67, impact: '67 school meals funded' },
      { cause: 'Healthcare', donated: 556.89, impact: '45 medical checkups covered' },
      { cause: 'Environment', donated: 247.94, impact: '62 trees planted' }
    ]
  };

  // Animate total revenue counter
  useEffect(() => {
    const timer = setInterval(() => {
      setTotalRevenue(prev => {
        if (prev < dashboardData.totalRevenue) {
          return Math.min(prev + 150, dashboardData.totalRevenue);
        }
        return prev;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [dashboardData.totalRevenue]);

  const getStatusBadge = () => {
    switch (dashboardData.verificationStatus) {
      case 'verified':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-medium">Verified Partner</span>
          </div>
        );
      case 'pending':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full">
            <Clock className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">Pending Verification</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-sm font-medium">Verification Required</span>
          </div>
        );
    }
  };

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
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-3xl font-poppins font-bold text-white">
                  {dashboardData.organizationName}
                </h1>
                {getStatusBadge()}
              </div>
              <p className="text-gray-400">Partner dashboard - Track your impact and business metrics in real-time.</p>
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
              <Link to="/partner/products/add" className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Product
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { 
              title: 'Total Revenue', 
              value: `$${totalRevenue.toFixed(2)}`, 
              change: '+18.5%', 
              icon: DollarSign, 
              color: 'from-green-500 to-emerald-500',
              description: 'All-time earnings'
            },
            { 
              title: 'Donations Generated', 
              value: `$${dashboardData.totalDonations}`, 
              change: '+15.2%', 
              icon: Handshake, 
              color: 'from-blue-500 to-cyan-500',
              description: 'Total impact created'
            },
            { 
              title: 'Products Listed', 
              value: dashboardData.productsListed, 
              change: '+3', 
              icon: ShoppingBag, 
              color: 'from-purple-500 to-pink-500',
              description: 'Active listings'
            },
            { 
              title: 'Profile Views', 
              value: dashboardData.views.toLocaleString(), 
              change: '+24.8%', 
              icon: Eye, 
              color: 'from-yellow-500 to-orange-500',
              description: 'Monthly visibility'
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
            {/* Revenue & Donation Trend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-semibold text-white">Revenue & Impact Trend</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <BarChart3 className="w-4 h-4" />
                  Monthly Overview
                </div>
              </div>
              
              <div className="flex items-end justify-between h-48 gap-4">
                {dashboardData.monthlyTrend.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex gap-1 mb-2" style={{ height: '180px' }}>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(data.revenue / 2500) * 100}%` }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-accent to-primary rounded-t-lg min-h-[20px]"
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(data.donations / 250) * 100}%` }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-green-500 to-emerald-500 rounded-t-lg min-h-[15px]"
                      />
                    </div>
                    <span className="text-xs text-gray-400 mb-1">{data.month}</span>
                    <div className="text-center">
                      <div className="text-xs text-white font-medium">${data.revenue}</div>
                      <div className="text-xs text-green-400">${data.donations}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-accent to-primary rounded-full" />
                  <span className="text-sm text-gray-400">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                  <span className="text-sm text-gray-400">Donations</span>
                </div>
              </div>
            </motion.div>

            {/* Recent Sales */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-semibold text-white">Recent Sales</h2>
                <Link to="/partner/sales" className="text-accent hover:text-primary transition-colors text-sm flex items-center gap-1">
                  View all <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {dashboardData.recentSales.map((sale, index) => (
                  <motion.div
                    key={sale.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                        <ShoppingBag className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{sale.product}</h3>
                        <p className="text-sm text-gray-400">Donated: ${sale.donation}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-white">${sale.amount}</p>
                      <p className="text-xs text-gray-400">{sale.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Impact Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Impact Created</h2>
              
              <div className="space-y-4">
                {dashboardData.impactMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.cause}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="p-4 bg-white/5 rounded-xl"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{metric.cause}</span>
                      <span className="text-accent font-semibold">${metric.donated}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{metric.impact}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-accent/10 rounded-xl border border-accent/20">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-accent" />
                  <span className="text-accent font-medium">Impact Score</span>
                </div>
                <p className="text-2xl font-bold text-white">{dashboardData.impactScore}/10</p>
                <p className="text-gray-400 text-sm">Excellent community rating!</p>
              </div>
            </motion.div>

            {/* Top Products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-poppins font-semibold text-white">Top Products</h2>
                <Link to="/partner/products" className="text-accent hover:text-primary transition-colors text-sm flex items-center gap-1">
                  Manage <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {dashboardData.topProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium text-sm">{product.name}</span>
                      <span className="text-accent text-sm font-semibold">${product.revenue}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{product.sales} sales</span>
                      <span>{product.conversionRate}% conversion</span>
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
                  { icon: Plus, text: 'Add New Product', href: '/partner/products/add', color: 'from-blue-500 to-cyan-500' },
                  { icon: Activity, text: 'Impact Simulator', href: '/impact-simulator', color: 'from-purple-500 to-pink-500' },
                  { icon: BarChart3, text: 'Analytics', href: '/partner/analytics', color: 'from-green-500 to-emerald-500' },
                  { icon: Settings, text: 'Account Settings', href: '/partner/settings', color: 'from-yellow-500 to-orange-500' }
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
