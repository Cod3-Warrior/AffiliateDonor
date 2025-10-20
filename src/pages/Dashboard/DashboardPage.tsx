import { motion } from 'framer-motion';
import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Heart, ShoppingBag, Users, DollarSign, Calendar, Award, Target } from 'lucide-react';

const impactData = [
  { month: 'Jan', donations: 12000, purchases: 8500, impact: 20500 },
  { month: 'Feb', donations: 15800, purchases: 9200, impact: 25000 },
  { month: 'Mar', donations: 14200, purchases: 11800, impact: 26000 },
  { month: 'Apr', donations: 18900, purchases: 15600, impact: 34500 },
  { month: 'May', donations: 22100, purchases: 18200, impact: 40300 },
  { month: 'Jun', donations: 19800, purchases: 16400, impact: 36200 },
];

const causeDistribution = [
  { name: 'Education', value: 35, color: '#2563EB' },
  { name: 'Health', value: 25, color: '#06B6D4' },
  { name: 'Environment', value: 20, color: '#22C55E' },
  { name: 'Housing', value: 15, color: '#F59E0B' },
  { name: 'Community', value: 5, color: '#EF4444' },
];

const recentActivity = [
  { id: 1, type: 'donation', amount: 75, cause: 'Clean Water Initiative', user: 'Sarah M.', time: '2 hours ago', icon: Heart },
  { id: 2, type: 'purchase', amount: 120, store: 'Amazon', commission: 6, user: 'Mike R.', time: '3 hours ago', icon: ShoppingBag },
  { id: 3, type: 'donation', amount: 50, cause: 'Education Fund', user: 'Emma L.', time: '5 hours ago', icon: Heart },
  { id: 4, type: 'purchase', amount: 89, store: 'Nike', commission: 7.12, user: 'David K.', time: '6 hours ago', icon: ShoppingBag },
  { id: 5, type: 'donation', amount: 200, cause: 'Healthcare Access', user: 'Lisa T.', time: '8 hours ago', icon: Heart },
  { id: 6, type: 'purchase', amount: 156, store: 'Target', commission: 9.36, user: 'James P.', time: '10 hours ago', icon: ShoppingBag },
];

function StatCard({ icon: Icon, label, value, change, color }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-dark rounded-2xl p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg bg-gradient-to-br ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {change && (
          <span className={`text-sm font-medium flex items-center gap-1 ${
            change > 0 ? 'text-success' : 'text-error'
          }`}>
            <TrendingUp className="w-4 h-4" />
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <div className="text-3xl font-bold font-poppins mb-1">{value}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('month');

  const stats = [
    { icon: DollarSign, label: 'Total Community Donations', value: '$127,450', change: 18, color: 'from-primary to-accent' },
    { icon: Heart, label: 'Lives Impacted (All Users)', value: '2,847', change: 24, color: 'from-success to-primary' },
    { icon: ShoppingBag, label: 'Total Purchases Made', value: '1,234', change: 31, color: 'from-accent to-success' },
    { icon: Award, label: 'Community Impact Score', value: '94/100', change: 7, color: 'from-warning to-error' },
  ];

  return (
    <div className="min-h-screen bg-background py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-2">
            Community <span className="gradient-text">Impact Dashboard</span>
          </h1>
          <p className="text-gray-400 mb-6">See the amazing impact our community is creating together!</p>
          <p className="text-lg text-white/80 max-w-2xl">
            Explore aggregated metrics from all donors and partners working together to make a difference. 
            Join our community and contribute to these collective achievements.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Impact Over Time */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 glass-dark rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-poppins font-bold">Community Impact Over Time</h2>
              <div className="flex gap-2">
                {['week', 'month', 'year'].map((range) => (
                  <motion.button
                    key={range}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 rounded-lg text-sm capitalize ${
                      timeRange === range
                        ? 'bg-gradient-to-r from-primary to-accent'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {range}
                  </motion.button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={impactData}>
                <defs>
                  <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="donations" 
                  stroke="#2563EB" 
                  fillOpacity={1} 
                  fill="url(#colorDonations)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="purchases" 
                  stroke="#06B6D4" 
                  fillOpacity={1} 
                  fill="url(#colorPurchases)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Cause Distribution */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-dark rounded-2xl p-6"
          >
            <h2 className="text-xl font-poppins font-bold mb-6">Community Cause Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={causeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name} ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {causeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-dark rounded-2xl p-6"
        >
          <h2 className="text-xl font-poppins font-bold mb-6">Recent Community Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'donation' 
                      ? 'bg-gradient-to-br from-primary to-accent' 
                      : 'bg-gradient-to-br from-success to-primary'
                  }`}>
                    <activity.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium">
                      {activity.type === 'donation' 
                        ? `${activity.user} donated to ${activity.cause}`
                        : `${activity.user} purchased from ${activity.store}`
                      }
                    </div>
                    <div className="text-sm text-gray-400">{activity.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">${activity.amount}</div>
                  {activity.commission && (
                    <div className="text-sm text-success">
                      +${activity.commission} donated
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Goals Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="glass-dark rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-accent" />
              <h3 className="text-lg font-poppins font-bold">Community Monthly Goal</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-medium">$89,450 / $100,000</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '89.5%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>
              <p className="text-sm text-gray-400">
                Our community is 89.5% of the way to our monthly donation goal! Join us in making this milestone.
              </p>
            </div>
          </div>

          <div className="glass-dark rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-success" />
              <h3 className="text-lg font-poppins font-bold">Community Achievements</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-bold">45</div>
                <div className="text-sm text-gray-400">Causes Supported</div>
              </div>
              <div>
                <div className="text-2xl font-bold">12,847</div>
                <div className="text-sm text-gray-400">Total Actions</div>
              </div>
              <div>
                <div className="text-2xl font-bold">1,256</div>
                <div className="text-sm text-gray-400">Active Members</div>
              </div>
              <div>
                <div className="text-2xl font-bold">28</div>
                <div className="text-sm text-gray-400">Partner Organizations</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
