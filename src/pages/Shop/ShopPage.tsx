import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Search, ShoppingBag, ExternalLink, Tag, Star, TrendingUp, Filter, X } from 'lucide-react';
import ProductSearch from './ProductSearch';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  brand: string;
  category: string;
  rating: number;
  reviews: number;
  affiliate: string;
  commission: number;
  tracked: boolean;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    description: 'Latest Apple smartphone with advanced features',
    price: 1199,
    originalPrice: 1299,
    image: '/api/placeholder/300/300',
    brand: 'Apple',
    category: 'Electronics',
    rating: 4.8,
    reviews: 2341,
    affiliate: 'Amazon',
    commission: 5,
    tracked: true
  },
  {
    id: '2',
    name: 'Nike Air Max 270',
    description: 'Comfortable running shoes with Air Max cushioning',
    price: 150,
    originalPrice: 180,
    image: '/api/placeholder/300/300',
    brand: 'Nike',
    category: 'Fashion',
    rating: 4.6,
    reviews: 892,
    affiliate: 'Nike Store',
    commission: 8,
    tracked: true
  },
  {
    id: '3',
    name: 'Samsung 65" OLED TV',
    description: '4K Smart TV with stunning picture quality',
    price: 1799,
    originalPrice: 2199,
    image: '/api/placeholder/300/300',
    brand: 'Samsung',
    category: 'Electronics',
    rating: 4.7,
    reviews: 567,
    affiliate: 'Best Buy',
    commission: 3,
    tracked: true
  },
  {
    id: '4',
    name: 'Yoga Mat Premium',
    description: 'Non-slip exercise mat for yoga and fitness',
    price: 45,
    image: '/api/placeholder/300/300',
    brand: 'Liforme',
    category: 'Sports',
    rating: 4.5,
    reviews: 234,
    affiliate: 'Target',
    commission: 10,
    tracked: true
  },
  {
    id: '5',
    name: 'Sony WH-1000XM5',
    description: 'Premium noise-canceling wireless headphones',
    price: 399,
    image: '/api/placeholder/300/300',
    brand: 'Sony',
    category: 'Electronics',
    rating: 4.9,
    reviews: 3456,
    affiliate: 'Amazon',
    commission: 6,
    tracked: true
  },
  {
    id: '6',
    name: 'Instant Pot Duo',
    description: '7-in-1 electric pressure cooker',
    price: 89,
    originalPrice: 119,
    image: '/api/placeholder/300/300',
    brand: 'Instant Pot',
    category: 'Home',
    rating: 4.6,
    reviews: 8901,
    affiliate: 'Walmart',
    commission: 7,
    tracked: true
  }
];

function ProductTile({ product, index }: { product: Product; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleShopNow = () => {
    // Track affiliate click and redirect
    console.log(`Redirecting to ${product.affiliate} for ${product.name}`);
    window.open(`https://example.com/affiliate/${product.id}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl glass-dark">
        {/* Tracked Badge */}
        {product.tracked && (
          <motion.div
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-success/80 to-success rounded-full text-xs font-semibold backdrop-blur-sm"
          >
            ✓ Tracked
          </motion.div>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <motion.div
            initial={{ x: 100 }}
            animate={{ x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="absolute top-4 right-4 z-10 px-3 py-1 bg-error/80 rounded-full text-xs font-semibold backdrop-blur-sm"
          >
            -{discount}%
          </motion.div>
        )}

        {/* Image */}
        <div className="relative h-64 overflow-hidden bg-white/5">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Quick Shop Overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center"
              >
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleShopNow}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold flex items-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Shop Now
                  <ExternalLink className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-accent font-medium">{product.brand}</span>
            <span className="text-gray-400">{product.category}</span>
          </div>

          {/* Product Name */}
          <h3 className="text-lg font-semibold line-clamp-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-400">
              {product.rating} ({product.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-sm">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Commission Info */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-sm">
              <Tag className="w-4 h-4 text-success" />
              <span className="text-gray-400">
                {product.commission}% donated
              </span>
            </div>
            <span className="text-sm text-gray-400">
              via {product.affiliate}
            </span>
          </div>

          {/* Donation Impact */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="text-center py-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg"
          >
            <span className="text-sm font-medium">
              ${((product.price * product.commission) / 100).toFixed(2)} to your cause
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Electronics', 'Fashion', 'Sports', 'Home'];
  const brands = ['All', 'Apple', 'Nike', 'Samsung', 'Sony', 'Liforme', 'Instant Pot'];

  useEffect(() => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== 'All') {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    // Price filter
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    filtered.sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'commission') return b.commission - a.commission;
      return 0;
    });

    setFilteredProducts(filtered);
  }, [selectedCategory, selectedBrand, priceRange, sortBy, products]);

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
            Shop & <span className="gradient-text">Contribute</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every purchase generates a donation to your chosen cause. Shop from top brands while making a difference.
          </p>
        </motion.div>

        {/* Search Component */}
        <ProductSearch onSearch={(query: string) => {
          // Filter products based on search
          const filtered = mockProducts.filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase())
          );
          setProducts(filtered);
        }} />

        {/* Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 space-y-4"
        >
          <div className="flex flex-wrap gap-4 items-center justify-between">
            {/* Mobile Filter Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 glass rounded-lg"
            >
              <Filter className="w-5 h-5" />
              Filters
            </motion.button>

            {/* Desktop Filters */}
            <div className="hidden md:flex flex-wrap gap-4">
              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent hover:border-accent/70 transition-colors"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-gray-800 text-white">{cat}</option>
                ))}
              </select>

              {/* Brand Filter */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent hover:border-accent/70 transition-colors"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand} className="bg-gray-800 text-white">{brand}</option>
                ))}
              </select>

              {/* Price Range */}
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                  className="w-20 px-2 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="Min"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-20 px-2 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="Max"
                />
              </div>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent hover:border-accent/70 transition-colors"
            >
              <option value="featured" className="bg-gray-800 text-white">Featured</option>
              <option value="price-low" className="bg-gray-800 text-white">Price: Low to High</option>
              <option value="price-high" className="bg-gray-800 text-white">Price: High to Low</option>
              <option value="rating" className="bg-gray-800 text-white">Highest Rated</option>
              <option value="commission" className="bg-gray-800 text-white">Highest Donation</option>
            </select>
          </div>

          {/* Mobile Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden space-y-4 overflow-hidden"
              >
                {/* Mobile filter controls here */}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 flex items-center gap-2 text-gray-400"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Showing {filteredProducts.length} products</span>
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <ProductTile key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-gray-400">Try adjusting your filters or search query</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
