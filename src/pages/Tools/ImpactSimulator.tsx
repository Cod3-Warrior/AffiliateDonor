import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Calculator, 
  Droplets, 
  GraduationCap, 
  Stethoscope, 
  TreePine,
  Home,
  Utensils,
  Heart,
  Users,
  Award,
  Zap,
  Target,
  TrendingUp,
  RefreshCw,
  Sparkles
} from 'lucide-react';

interface ImpactData {
  id: string;
  category: string;
  icon: any;
  color: string;
  impacts: {
    amount: number;
    description: string;
    visualization: string;
    timeframe: string;
  }[];
}

export default function ImpactSimulator() {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [selectedCategory, setSelectedCategory] = useState('water');
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentImpact, setCurrentImpact] = useState<any>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const impactCategories: ImpactData[] = [
    {
      id: 'water',
      category: 'Clean Water',
      icon: Droplets,
      color: 'from-blue-500 to-cyan-500',
      impacts: [
        { amount: 10, description: '2 days of clean water for a family', visualization: '👨‍👩‍👧‍👦 💧', timeframe: '2 days' },
        { amount: 25, description: '1 week of clean water for a family', visualization: '👨‍👩‍👧‍👦 💧💧', timeframe: '1 week' },
        { amount: 50, description: '2 weeks of clean water for a family', visualization: '👨‍👩‍👧‍👦 💧💧💧', timeframe: '2 weeks' },
        { amount: 100, description: '1 month of clean water for a family', visualization: '👨‍👩‍👧‍👦 💧💧💧💧', timeframe: '1 month' },
        { amount: 250, description: '3 months of clean water for a family', visualization: '👨‍👩‍👧‍👦 🏠 💧💧💧💧💧', timeframe: '3 months' },
        { amount: 500, description: '6 months of clean water for a family', visualization: '👨‍👩‍👧‍👦👨‍👩‍👧‍👦 🏠💧💧💧💧💧', timeframe: '6 months' }
      ]
    },
    {
      id: 'education',
      category: 'Education',
      icon: GraduationCap, 
      color: 'from-purple-500 to-pink-500',
      impacts: [
        { amount: 10, description: '4 school meals for children', visualization: '🍎🍞🥛', timeframe: 'immediate' },
        { amount: 25, description: '10 school meals + basic supplies', visualization: '🍎🍞🥛📚✏️', timeframe: 'immediate' },
        { amount: 50, description: '1 month of school meals for a child', visualization: '👧📚🍎🍞🥛', timeframe: '1 month' },
        { amount: 100, description: '2 months of education support', visualization: '👧👦📚🍎🍞🥛📝', timeframe: '2 months' },
        { amount: 250, description: '6 months of full education support', visualization: '👧👦📚🏫🍎🍞🥛📝', timeframe: '6 months' },
        { amount: 500, description: '1 year of education for a child', visualization: '👧👦📚🏫🎓🍎🍞🥛', timeframe: '1 year' }
      ]
    },
    {
      id: 'healthcare',
      category: 'Healthcare',
      icon: Stethoscope,
      color: 'from-green-500 to-emerald-500',
      impacts: [
        { amount: 10, description: '2 basic medical checkups', visualization: '🩺👩‍⚕️', timeframe: 'immediate' },
        { amount: 25, description: '1 vaccination + checkup', visualization: '💉🩺👩‍⚕️', timeframe: 'immediate' },
        { amount: 50, description: '3 vaccinations for children', visualization: '💉💉💉👶👧👦', timeframe: 'immediate' },
        { amount: 100, description: '1 month of basic healthcare', visualization: '🏥💉🩺💊👩‍⚕️', timeframe: '1 month' },
        { amount: 250, description: '3 months of healthcare support', visualization: '🏥💉🩺💊👩‍⚕️❤️', timeframe: '3 months' },
        { amount: 500, description: '6 months comprehensive care', visualization: '🏥💉🩺💊👩‍⚕️❤️🔬', timeframe: '6 months' }
      ]
    },
    {
      id: 'environment',
      category: 'Environment',
      icon: TreePine,
      color: 'from-emerald-500 to-green-600',
      impacts: [
        { amount: 10, description: '5 trees planted', visualization: '🌱🌱🌱🌱🌱', timeframe: 'immediate' },
        { amount: 25, description: '12 trees planted', visualization: '🌲🌲🌲🌲🌲🌱🌱', timeframe: 'immediate' },
        { amount: 50, description: '25 trees planted', visualization: '🌲🌲🌲🌲🌲🌳🌳🌳', timeframe: 'immediate' },
        { amount: 100, description: '50 trees + soil restoration', visualization: '🌲🌲🌲🌲🌳🌳🌳🌳🌍', timeframe: '1 month' },
        { amount: 250, description: '125 trees + wildlife habitat', visualization: '🌲🌲🌲🌳🌳🌳🌍🦋🐦', timeframe: '3 months' },
        { amount: 500, description: '250 trees + forest restoration', visualization: '🌲🌲🌲🌳🌳🌳🌍🦋🐦🌿', timeframe: '6 months' }
      ]
    },
    {
      id: 'housing',
      category: 'Housing',
      icon: Home,
      color: 'from-orange-500 to-red-500',
      impacts: [
        { amount: 10, description: '1 day of temporary shelter', visualization: '⛺🏠', timeframe: '1 day' },
        { amount: 25, description: '3 days of emergency housing', visualization: '⛺🏠🛡️', timeframe: '3 days' },
        { amount: 50, description: '1 week of safe accommodation', visualization: '🏠🛡️🔒', timeframe: '1 week' },
        { amount: 100, description: '2 weeks of housing support', visualization: '🏠🛡️🔒🛏️', timeframe: '2 weeks' },
        { amount: 250, description: '1 month of stable housing', visualization: '🏠🛡️🔒🛏️🍽️', timeframe: '1 month' },
        { amount: 500, description: '2 months housing + support', visualization: '🏠🛡️🔒🛏️🍽️❤️', timeframe: '2 months' }
      ]
    },
    {
      id: 'food',
      category: 'Food Security',
      icon: Utensils,
      color: 'from-yellow-500 to-orange-500',
      impacts: [
        { amount: 10, description: '20 meals for families in need', visualization: '🍽️🍽️🍽️🍽️', timeframe: 'immediate' },
        { amount: 25, description: '50 nutritious meals', visualization: '🍽️🥗🍞🥛🍎', timeframe: 'immediate' },
        { amount: 50, description: '100 meals + nutrition support', visualization: '🍽️🥗🍞🥛🍎👨‍👩‍👧‍👦', timeframe: '1 week' },
        { amount: 100, description: '1 month of food for a family', visualization: '🍽️🥗🍞🥛🍎👨‍👩‍👧‍👦🏪', timeframe: '1 month' },
        { amount: 250, description: '3 months of food security', visualization: '🍽️🥗🍞🥛🍎👨‍👩‍👧‍👦🏪🌾', timeframe: '3 months' },
        { amount: 500, description: '6 months comprehensive nutrition', visualization: '🍽️🥗🍞🥛🍎👨‍👩‍👧‍👦🏪🌾💪', timeframe: '6 months' }
      ]
    }
  ];

  const quickAmounts = [10, 25, 50, 100, 250, 500, 1000];

  const calculateImpact = (amount: number, category: string) => {
    const categoryData = impactCategories.find(cat => cat.id === category);
    if (!categoryData) return null;

    // Find the best matching impact level
    const sortedImpacts = [...categoryData.impacts].sort((a, b) => a.amount - b.amount);
    let bestMatch = sortedImpacts[0];
    
    for (const impact of sortedImpacts) {
      if (amount >= impact.amount) {
        bestMatch = impact;
      } else {
        break;
      }
    }

    // Calculate multiplier if amount is higher than the base
    const multiplier = Math.floor(amount / bestMatch.amount);
    
    return {
      ...bestMatch,
      actualAmount: amount,
      multiplier,
      scaledDescription: multiplier > 1 
        ? bestMatch.description.replace(/(\d+)/, (match) => (parseInt(match) * multiplier).toString())
        : bestMatch.description,
      categoryData
    };
  };

  const simulateImpact = () => {
    setIsAnimating(true);
    setShowConfetti(false);
    
    setTimeout(() => {
      const impact = calculateImpact(selectedAmount, selectedCategory);
      setCurrentImpact(impact);
      setIsAnimating(false);
      setShowConfetti(true);
      
      setTimeout(() => setShowConfetti(false), 3000);
    }, 1500);
  };

  const achievements = [
    { name: 'First Impact', threshold: 10, icon: Target, description: 'Created your first impact simulation' },
    { name: 'Change Maker', threshold: 100, icon: Heart, description: 'Simulated $100+ in donations' },
    { name: 'Impact Hero', threshold: 500, icon: Award, description: 'Reached $500 impact potential' },
    { name: 'World Changer', threshold: 1000, icon: Sparkles, description: 'Achieved $1000+ impact vision' }
  ];

  const getAchievements = () => {
    return achievements.filter(achievement => selectedAmount >= achievement.threshold);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-poppins font-bold text-white">Impact Simulator</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Visualize how your donations create real change in the world. Enter an amount and see the immediate impact you can make.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Amount Input */}
            <div className="glass rounded-2xl p-8">
              <h2 className="text-2xl font-poppins font-semibold text-white mb-6">Choose Your Impact Amount</h2>
              
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-gray-400">$</span>
                  <input
                    type="number"
                    value={selectedAmount}
                    onChange={(e) => setSelectedAmount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="flex-1 text-4xl font-bold bg-transparent border-b-2 border-accent text-white focus:outline-none focus:border-primary transition-colors"
                    min="1"
                    max="10000"
                  />
                </div>
                
                <input
                  type="range"
                  min="1"
                  max="1000"
                  value={selectedAmount}
                  onChange={(e) => setSelectedAmount(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-4 gap-3 mb-6">
                {quickAmounts.map((amount) => (
                  <motion.button
                    key={amount}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                      selectedAmount === amount
                        ? 'bg-gradient-to-r from-accent to-primary text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    ${amount}
                  </motion.button>
                ))}
              </div>

              {/* Category Selection */}
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Impact Category</h3>
                <div className="grid grid-cols-2 gap-3">
                  {impactCategories.map((category) => (
                    <motion.button
                      key={category.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`p-4 rounded-xl transition-all ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-br from-accent/20 to-primary/20 border-2 border-accent'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-2`}>
                        <category.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white text-sm font-medium">{category.category}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Simulate Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={simulateImpact}
                disabled={isAnimating}
                className="w-full mt-8 py-4 bg-gradient-to-r from-accent to-primary text-white font-semibold rounded-xl hover:shadow-glow transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {isAnimating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Calculating Impact...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Simulate Impact
                  </>
                )}
              </motion.button>
            </div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-poppins font-semibold text-white mb-4">Your Achievements</h3>
              <div className="space-y-3">
                {getAchievements().map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl border border-yellow-500/30"
                  >
                    <achievement.icon className="w-6 h-6 text-yellow-400" />
                    <div>
                      <p className="font-medium text-white">{achievement.name}</p>
                      <p className="text-xs text-gray-400">{achievement.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            {/* Impact Visualization */}
            <div className="glass rounded-2xl p-8 min-h-[400px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {isAnimating ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-center"
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <RefreshCw className="w-12 h-12 text-white animate-spin" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Calculating Your Impact</h3>
                    <p className="text-gray-400">Measuring the change you'll create...</p>
                  </motion.div>
                ) : currentImpact ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-center w-full"
                  >
                    {showConfetti && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 pointer-events-none"
                      >
                        {[...Array(20)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                            initial={{
                              x: Math.random() * 400,
                              y: Math.random() * 300,
                              scale: 0,
                            }}
                            animate={{
                              y: [null, -100],
                              scale: [0, 1, 0],
                              rotate: [0, 360],
                            }}
                            transition={{
                              duration: 2,
                              delay: Math.random() * 0.5,
                            }}
                          />
                        ))}
                      </motion.div>
                    )}
                    
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentImpact.categoryData.color} flex items-center justify-center mx-auto mb-6`}>
                      <currentImpact.categoryData.icon className="w-10 h-10 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-poppins font-bold text-white mb-4">
                      Your ${selectedAmount} Creates:
                    </h3>
                    
                    <div className="text-6xl mb-6">
                      {currentImpact.visualization.repeat(Math.min(currentImpact.multiplier, 3))}
                    </div>
                    
                    <p className="text-xl text-gray-300 mb-4">
                      {currentImpact.scaledDescription}
                    </p>
                    
                    <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        <span>{currentImpact.timeframe}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        <span>{currentImpact.multiplier}x impact</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Calculator className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Ready to Simulate?</h3>
                    <p className="text-gray-400">Choose an amount and category, then click "Simulate Impact" to see the change you'll create.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* How It Works */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-poppins font-semibold text-white mb-4">How It Works</h3>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">1</div>
                  <p>Shop through our partner retailers as you normally would</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">2</div>
                  <p>We receive a commission from your purchase</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">3</div>
                  <p>100% of that commission goes to your chosen causes</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">4</div>
                  <p>Your impact creates real change in communities worldwide</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
