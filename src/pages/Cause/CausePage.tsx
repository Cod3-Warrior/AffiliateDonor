import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, Globe, GraduationCap, Stethoscope, Trees, Home, Users, Filter, Search, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Cause {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: any;
  raised: number;
  goal: number;
  supporters: number;
  image: string;
  featured?: boolean;
}

const causes: Cause[] = [
  {
    id: '1',
    title: 'Clean Water for Villages',
    description: 'Providing clean water access to remote villages in developing countries.',
    category: 'Health',
    icon: Stethoscope,
    raised: 45000,
    goal: 100000,
    supporters: 234,
    image: '/api/placeholder/400/300',
    featured: true
  },
  {
    id: '2',
    title: 'Education for Every Child',
    description: 'Building schools and providing educational resources to underprivileged children.',
    category: 'Education',
    icon: GraduationCap,
    raised: 78000,
    goal: 150000,
    supporters: 456,
    image: '/api/placeholder/400/300',
    featured: true
  },
  {
    id: '3',
    title: 'Save the Rainforest',
    description: 'Protecting endangered rainforest ecosystems and wildlife habitats.',
    category: 'Environment',
    icon: Trees,
    raised: 120000,
    goal: 200000,
    supporters: 789,
    image: '/api/placeholder/400/300'
  },
  {
    id: '4',
    title: 'Homes for the Homeless',
    description: 'Building sustainable housing solutions for homeless communities.',
    category: 'Housing',
    icon: Home,
    raised: 65000,
    goal: 100000,
    supporters: 345,
    image: '/api/placeholder/400/300'
  },
  {
    id: '5',
    title: 'Global Health Initiative',
    description: 'Providing medical care and vaccines to underserved populations.',
    category: 'Health',
    icon: Heart,
    raised: 95000,
    goal: 180000,
    supporters: 567,
    image: '/api/placeholder/400/300'
  },
  {
    id: '6',
    title: 'Community Development',
    description: 'Empowering local communities through sustainable development projects.',
    category: 'Community',
    icon: Users,
    raised: 55000,
    goal: 120000,
    supporters: 234,
    image: '/api/placeholder/400/300'
  }
];

const categories = [
  { name: 'All', icon: Globe },
  { name: 'Health', icon: Stethoscope },
  { name: 'Education', icon: GraduationCap },
  { name: 'Environment', icon: Trees },
  { name: 'Housing', icon: Home },
  { name: 'Community', icon: Users }
];

function CauseCard({ cause, index }: { cause: Cause; index: number }) {
  const navigate = useNavigate();
  const progress = (cause.raised / cause.goal) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      onClick={() => navigate(`/causes/${cause.id}`)}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl glass-dark">
        {/* Featured Badge */}
        {cause.featured && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="absolute top-4 right-4 z-10 px-3 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-xs font-semibold"
          >
            Featured
          </motion.div>
        )}

        {/* Image with overlay */}
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
          <img
            src={cause.image}
            alt={cause.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 glass rounded-full">
            <cause.icon className="w-4 h-4" />
            <span className="text-xs font-medium">{cause.category}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-poppins font-semibold mb-2 group-hover:text-accent transition-colors">
              {cause.title}
            </h3>
            <p className="text-gray-400 text-sm line-clamp-2">
              {cause.description}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Progress</span>
              <span className="font-semibold">{progress.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                className="h-full bg-gradient-to-r from-primary to-accent"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-between pt-4 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold font-poppins">
                ${(cause.raised / 1000).toFixed(0)}k
              </div>
              <div className="text-xs text-gray-400">of ${(cause.goal / 1000).toFixed(0)}k goal</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold font-poppins">
                {cause.supporters}
              </div>
              <div className="text-xs text-gray-400">supporters</div>
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full btn-primary text-sm"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/causes/${cause.id}`);
            }}
          >
            Support This Cause
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CausePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filteredCauses = causes.filter(cause => {
    const matchesCategory = selectedCategory === 'All' || cause.category === selectedCategory;
    const matchesSearch = cause.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cause.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    if (sortBy === 'progress') return (b.raised / b.goal) - (a.raised / a.goal);
    if (sortBy === 'supporters') return b.supporters - a.supporters;
    return 0;
  });

  return (
    <div className="min-h-screen bg-background py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-4">
            Causes That <span className="gradient-text">Matter</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose a cause close to your heart and make a real difference in the world.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 space-y-4"
        >
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search causes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            
            {/* Sort Dropdown */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-12 pr-8 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="progress">Most Progress</option>
                <option value="supporters">Most Supporters</option>
              </select>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.name;
              
              return (
                <motion.button
                  key={category.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-primary to-accent text-white'
                      : 'bg-white/10 hover:bg-white/20 text-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{category.name}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 flex items-center gap-2 text-gray-400"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Showing {filteredCauses.length} causes</span>
        </motion.div>

        {/* Causes Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCauses.map((cause, index) => (
              <CauseCard key={cause.id} cause={cause} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredCauses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No causes found</h3>
            <p className="text-gray-400">Try adjusting your filters or search query</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
