import { motion } from 'framer-motion';
import { useState } from 'react';
import { ShoppingBag, Package, Heart } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';
import { Suspense } from 'react';

interface MerchItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes?: string[];
  colors?: string[];
  model3d?: string;
}

const merchItems: MerchItem[] = [
  {
    id: '1',
    name: 'AffiliateDonor T-Shirt',
    price: 25,
    image: '/api/placeholder/400/400',
    category: 'Apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Navy']
  },
  {
    id: '2',
    name: 'Impact Hoodie',
    price: 45,
    image: '/api/placeholder/400/400',
    category: 'Apparel',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gray', 'Black']
  },
  {
    id: '3',
    name: 'Cause Wristband',
    price: 10,
    image: '/api/placeholder/400/400',
    category: 'Accessories',
    colors: ['Blue', 'Red', 'Green']
  },
  {
    id: '4',
    name: 'Eco Water Bottle',
    price: 20,
    image: '/api/placeholder/400/400',
    category: 'Accessories',
    colors: ['Silver', 'Black']
  },
  {
    id: '5',
    name: 'Donation Cap',
    price: 18,
    image: '/api/placeholder/400/400',
    category: 'Apparel',
    colors: ['Black', 'White', 'Blue']
  },
  {
    id: '6',
    name: 'Impact Tote Bag',
    price: 15,
    image: '/api/placeholder/400/400',
    category: 'Accessories',
    colors: ['Natural', 'Black']
  }
];

function Model3DPreview({ modelPath }: { modelPath?: string }) {
  // Placeholder 3D model - in production, load actual GLTF models
  return (
    <mesh rotation={[0, Date.now() * 0.001, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#2563EB" metalness={0.5} roughness={0.3} />
    </mesh>
  );
}

function MerchCard({ item, index }: { item: MerchItem; index: number }) {
  const [selectedSize, setSelectedSize] = useState(item.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(item.colors?.[0] || '');
  const [show3D, setShow3D] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl glass-dark">
        {/* Image/3D Preview */}
        <div className="relative h-64 overflow-hidden bg-white/5">
          {show3D && item.model3d ? (
            <Canvas camera={{ position: [0, 0, 5] }}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} />
                <Model3DPreview modelPath={item.model3d} />
                <OrbitControls enableZoom={false} />
                <Environment preset="studio" />
              </Suspense>
            </Canvas>
          ) : (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}
          
          {/* 3D Toggle Button */}
          {item.model3d && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShow3D(!show3D)}
              className="absolute top-4 right-4 p-2 glass rounded-lg"
            >
              {show3D ? '2D' : '3D'}
            </motion.button>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
              <span className="text-sm text-gray-400">{item.category}</span>
            </div>
            <span className="text-2xl font-bold">${item.price}</span>
          </div>

          {/* Size Selection */}
          {item.sizes && (
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Size:</label>
              <div className="flex gap-2">
                {item.sizes.map((size) => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                      selectedSize === size
                        ? 'bg-gradient-to-r from-primary to-accent'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {item.colors && (
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Color:</label>
              <div className="flex gap-2">
                {item.colors.map((color) => (
                  <motion.button
                    key={color}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                      selectedColor === color
                        ? 'bg-gradient-to-r from-primary to-accent'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {color}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Cart
          </motion.button>

          {/* Impact Message */}
          <div className="text-center py-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg">
            <span className="text-sm">100% of profits go to selected causes</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MerchPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Apparel', 'Accessories'];

  const filteredItems = selectedCategory === 'All' 
    ? merchItems 
    : merchItems.filter(item => item.category === selectedCategory);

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
            Official <span className="gradient-text">Merchandise</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Wear your support proudly. Every purchase funds causes that matter.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary to-accent'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Merch Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item, index) => (
            <MerchCard key={item.id} item={item} index={index} />
          ))}
        </motion.div>

        {/* Impact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 text-center"
        >
          <Heart className="w-16 h-16 mx-auto mb-4 text-accent" />
          <h2 className="text-3xl font-poppins font-bold mb-4">
            Every Purchase Makes a Difference
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            100% of profits from our merchandise go directly to supporting causes. 
            Wear your values and create impact with every item.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
