import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  Eye, 
  ShoppingBag, 
  Users,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart,
  LineChart,
  Target,
  Heart,
  Globe,
  Clock
} from 'lucide-react';

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Sample analytics data
  const analyticsData = {
    overview: {
      totalRevenue: 23847.50,
      revenueChange: 15.3,
      totalViews: 45623,
      viewsChange: 8.7,
      conversionRate: 3.2,
      conversionChange: -2.1,
      avgOrderValue: 67.45,
      aovChange: 12.8
    },
    revenueChart: [
      { date: '2025-10-01', revenue: 1245, donations: 124 },
      { date: '2025-10-02', revenue: 1678, donations: 168 },
      { date: '2025-10-03', revenue: 1456, donations: 146 },
      { date: '2025-10-04', revenue: 1989, donations: 199 },
      { date: '2025-10-05', revenue: 2234, donations: 223 },
      { date: '2025-10-06', revenue: 1876, donations: 188 },
      { date: '2025-10-07', revenue: 2103, donations: 210 }
    ],
    topProducts: [
      { name: 'Eco Water Bottle', sales: 234, revenue: 7020, views: 3456, conversionRate: 6.8 },
      { name: 'Organic T-Shirt', sales: 189, revenue: 8505, views: 2847, conversionRate: 6.6 },
      { name: 'Bamboo Phone Case', sales: 156, revenue: 3900, views: 2134, conversionRate: 7.3 },
      { name: 'Solar Power Bank', sales: 98, revenue: 7840, views: 1567, conversionRate: 6.3 },
      { name: 'Sustainable Backpack', sales: 87, revenue: 6960, views: 1234, conversionRate: 7.1 }
    ],
    trafficSources: [
      { source: 'Direct', visits: 12456, percentage: 35 },
      { source: 'Search Engines', visits: 8934, percentage: 25 },
      { source: 'Social Media', visits: 7123, percentage: 20 },
      { source: 'Email', visits: 4567, percentage: 13 },
      { source: 'Referrals', visits: 2543, percentage: 7 }
    ],
    demographics: {
      ageGroups: [
        { range: '18-24', percentage: 18 },
        { range: '25-34', percentage: 32 },
        { range: '35-44', percentage: 28 },
        { range: '45-54', percentage: 15 },
        { range: '55+', percentage: 7 }
      ],
      topCountries: [
        { country: 'United States', percentage: 45 },
        { country: 'Canada', percentage: 15 },
        { country: 'United Kingdom', percentage: 12 },
        { country: 'Australia', percentage: 8 },
        { country: 'Germany', percentage: 6 }
      ]
    },
    impactMetrics: [
      { cause: 'Clean Water', donated: 2456.78, impact: '491 days of clean water', growth: 12.4 },
      { cause: 'Education', donated: 1834.56, impact: '367 school meals', growth: 8.9 },
      { cause: 'Healthcare', donated: 2134.23, impact: '213 medical checkups', growth: 15.2 },
      { cause: 'Environment', donated: 1675.89, impact: '419 trees planted', growth: 6.7 }
    ]
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-green-400' : 'text-red-400';
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? TrendingUp : TrendingDown;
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
          <Link to="/partner/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-poppins font-bold text-white">Analytics Dashboard</h1>
                <p className="text-gray-400">Deep insights into your business performance</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent"
              >
                <option value="week" className="bg-gray-800 text-white">Last 7 Days</option>
                <option value="month" className="bg-gray-800 text-white">Last 30 Days</option>
                <option value="quarter" className="bg-gray-800 text-white">Last 90 Days</option>
                <option value="year" className="bg-gray-800 text-white">Last Year</option>
              </select>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/30 text-accent rounded-lg hover:bg-accent/30 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { 
              title: 'Total Revenue', 
              value: formatCurrency(analyticsData.overview.totalRevenue),
              change: analyticsData.overview.revenueChange,
              icon: DollarSign, 
              color: 'from-green-500 to-emerald-500'
            },
            { 
              title: 'Total Views', 
              value: formatNumber(analyticsData.overview.totalViews),
              change: analyticsData.overview.viewsChange,
              icon: Eye, 
              color: 'from-blue-500 to-cyan-500'
            },
            { 
              title: 'Conversion Rate', 
              value: `${analyticsData.overview.conversionRate}%`,
              change: analyticsData.overview.conversionChange,
              icon: Target, 
              color: 'from-purple-500 to-pink-500'
            },
            { 
              title: 'Avg Order Value', 
              value: formatCurrency(analyticsData.overview.avgOrderValue),
              change: analyticsData.overview.aovChange,
              icon: ShoppingBag, 
              color: 'from-yellow-500 to-orange-500'
            }
          ].map((metric, index) => {
            const ChangeIcon = getChangeIcon(metric.change);
            return (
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
                  <div className={`flex items-center gap-1 text-sm font-medium ${getChangeColor(metric.change)}`}>
                    <ChangeIcon className="w-4 h-4" />
                    {Math.abs(metric.change)}%
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{metric.value}</h3>
                <p className="text-gray-400 text-sm">{metric.title}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Revenue Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-poppins font-semibold text-white">Revenue & Donations Trend</h2>
                <div className="flex items-center gap-2">
                  <select 
                    value={selectedMetric}
                    onChange={(e) => setSelectedMetric(e.target.value)}
                    className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-accent"
                  >
                    <option value="revenue" className="bg-gray-800 text-white">Revenue</option>
                    <option value="donations" className="bg-gray-800 text-white">Donations</option>
                    <option value="both" className="bg-gray-800 text-white">Both</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-2 flex items-end justify-between h-56 gap-3 overflow-hidden">
                {analyticsData.revenueChart.map((data, index) => {
                  const maxRevenue = Math.max(...analyticsData.revenueChart.map(d => d.revenue));
                  const maxDonations = Math.max(...analyticsData.revenueChart.map(d => d.donations));
                  
                  return (
                    <div key={data.date} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex gap-1 mb-3" style={{ height: '150px' }}>
                        {(selectedMetric === 'revenue' || selectedMetric === 'both') && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                            transition={{ delay: 0.8 + index * 0.1 }}
                            className="flex-1 bg-gradient-to-t from-accent to-primary rounded-t-lg min-h-[20px]"
                            title={`Revenue: ${formatCurrency(data.revenue)}`}
                          />
                        )}
                        {(selectedMetric === 'donations' || selectedMetric === 'both') && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${(data.donations / maxDonations) * 100}%` }}
                            transition={{ delay: 0.9 + index * 0.1 }}
                            className="flex-1 bg-gradient-to-t from-green-500 to-emerald-500 rounded-t-lg min-h-[15px]"
                            title={`Donations: $${data.donations}`}
                          />
                        )}
                      </div>
                      <span className="text-xs text-gray-400 mb-1">{new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                      <div className="text-center">
                        <div className="text-xs text-white font-medium">{selectedMetric === 'donations' ? `$${data.donations}` : formatCurrency(data.revenue)}</div>
                        {(selectedMetric === 'both') && (
                          <div className="text-xs text-green-400">${data.donations}</div>
                        )}
                      </div>
                    </div>
                  );
                })}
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

            {/* Top Products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Top Performing Products</h2>
              
              <div className="space-y-4">
                {analyticsData.topProducts.map((product, index) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{product.name}</h3>
                        <p className="text-sm text-gray-400">{product.sales} sales • {formatNumber(product.views)} views</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-white">{formatCurrency(product.revenue)}</p>
                      <p className="text-sm text-accent">{product.conversionRate}% conversion</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Traffic Sources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Traffic Sources</h2>
              
              <div className="space-y-4">
                {analyticsData.trafficSources.map((source, index) => (
                  <motion.div
                    key={source.source}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium">{source.source}</span>
                      <span className="text-gray-400 text-sm">{source.percentage}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${source.percentage}%` }}
                        transition={{ delay: 1.2 + index * 0.1, duration: 0.8 }}
                        className="h-2 bg-gradient-to-r from-accent to-primary rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Impact Analytics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Impact Analytics</h2>
              
              <div className="space-y-4">
                {analyticsData.impactMetrics.map((metric, index) => {
                  const ChangeIcon = getChangeIcon(metric.growth);
                  return (
                    <motion.div
                      key={metric.cause}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2 + index * 0.1 }}
                      className="p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{metric.cause}</span>
                        <div className={`flex items-center gap-1 text-sm ${getChangeColor(metric.growth)}`}>
                          <ChangeIcon className="w-3 h-3" />
                          {metric.growth}%
                        </div>
                      </div>
                      <p className="text-accent font-semibold mb-1">{formatCurrency(metric.donated)}</p>
                      <p className="text-gray-400 text-sm">{metric.impact}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Demographics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-poppins font-semibold text-white mb-6">Demographics</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-3">Age Groups</h3>
                  <div className="space-y-2">
                    {analyticsData.demographics.ageGroups.map((group, index) => (
                      <div key={group.range} className="flex items-center justify-between">
                        <span className="text-white text-sm">{group.range}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-white/10 rounded-full h-1.5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(group.percentage / 35) * 100}%` }}
                              transition={{ delay: 1.5 + index * 0.1 }}
                              className="h-1.5 bg-gradient-to-r from-accent to-primary rounded-full"
                            />
                          </div>
                          <span className="text-gray-400 text-xs w-8">{group.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-400 mb-3">Top Countries</h3>
                  <div className="space-y-2">
                    {analyticsData.demographics.topCountries.map((country, index) => (
                      <div key={country.country} className="flex items-center justify-between">
                        <span className="text-white text-sm">{country.country}</span>
                        <span className="text-gray-400 text-xs">{country.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
