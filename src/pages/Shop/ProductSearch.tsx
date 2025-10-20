import { motion } from 'framer-motion';
import { Search, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ProductSearchProps {
  onSearch: (query: string) => void;
}

export default function ProductSearch({ onSearch }: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [placeholder, setPlaceholder] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const placeholders = [
    'Search for "iPhone"',
    'Try "Nike shoes"',
    'Find "Samsung TV"',
    'Look for "Yoga mat"',
    'Search "Headphones"'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let currentText = '';
    const targetText = placeholders[placeholderIndex];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex < targetText.length) {
        currentText = targetText.slice(0, charIndex + 1);
        setPlaceholder(currentText);
        charIndex++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [placeholderIndex]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    // Real-time search
    onSearch(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mb-8"
    >
      <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
        <div className="relative group">
          {/* Animated border gradient */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
          
          {/* Search input */}
          <div className="relative flex items-center">
            <Search className="absolute left-6 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleInputChange}
              placeholder={placeholder}
              className="w-full pl-14 pr-32 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-all"
            />
            
            {/* Search button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-2 px-6 py-2 bg-gradient-to-r from-primary to-accent rounded-xl font-medium flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Search
            </motion.button>
          </div>
        </div>

        {/* Popular searches */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-2 mt-4 justify-center"
        >
          <span className="text-gray-400 text-sm">Popular:</span>
          {['iPhone', 'Nike', 'Samsung', 'Laptop', 'Watch'].map((term) => (
            <motion.button
              key={term}
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchQuery(term);
                onSearch(term);
              }}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors"
            >
              {term}
            </motion.button>
          ))}
        </motion.div>
      </form>
    </motion.div>
  );
}
