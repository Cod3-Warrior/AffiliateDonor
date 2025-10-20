import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Upload, 
  X, 
  Plus,
  Package,
  DollarSign,
  Tag,
  FileText,
  Image,
  Save,
  Eye,
  AlertCircle,
  Check
} from 'lucide-react';

export default function AddProductPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    retailPrice: '',
    commissionRate: '',
    affiliateLink: '',
    tags: '',
    specifications: '',
    shippingInfo: '',
    returnPolicy: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    'Electronics',
    'Fashion & Apparel',
    'Home & Garden',
    'Health & Beauty',
    'Sports & Outdoors',
    'Books & Education',
    'Toys & Games',
    'Food & Beverages',
    'Automotive',
    'Arts & Crafts'
  ];

  const steps = [
    { id: 1, title: 'Basic Info', description: 'Product name, category, and description' },
    { id: 2, title: 'Pricing', description: 'Set pricing and commission details' },
    { id: 3, title: 'Media', description: 'Upload product images and videos' },
    { id: 4, title: 'Details', description: 'Additional specifications and policies' },
    { id: 5, title: 'Review', description: 'Review and publish your product' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setUploadedImages(prev => [...prev, ...newImages].slice(0, 5)); // Max 5 images
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'Product name is required';
        if (!formData.category) newErrors.category = 'Category is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        break;
      case 2:
        if (!formData.price) newErrors.price = 'Price is required';
        if (!formData.retailPrice) newErrors.retailPrice = 'Retail price is required';
        if (!formData.commissionRate) newErrors.commissionRate = 'Commission rate is required';
        if (!formData.affiliateLink) newErrors.affiliateLink = 'Affiliate link is required';
        break;
      case 3:
        if (uploadedImages.length === 0) newErrors.images = 'At least one product image is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success - redirect to partner dashboard
      navigate('/partner/dashboard');
    } catch (error) {
      setErrors({ submit: 'Failed to create product. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                  errors.name ? 'border-red-500' : 'border-white/20'
                }`}
                placeholder="Enter product name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white focus:outline-none focus:border-accent transition-colors ${
                  errors.category ? 'border-red-500' : 'border-white/20'
                }`}
              >
                <option value="" className="bg-gray-800 text-white">Select a category</option>
                {categories.map(category => (
                  <option key={category} value={category} className="bg-gray-800 text-white">
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Product Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={5}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none ${
                  errors.description ? 'border-red-500' : 'border-white/20'
                }`}
                placeholder="Describe your product, its benefits, and key features..."
              />
              {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
              <p className="mt-1 text-xs text-gray-400">{formData.description.length}/500 characters</p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Price *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                      errors.price ? 'border-red-500' : 'border-white/20'
                    }`}
                    placeholder="0.00"
                  />
                </div>
                {errors.price && <p className="mt-1 text-sm text-red-400">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Retail Price *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    step="0.01"
                    value={formData.retailPrice}
                    onChange={(e) => handleInputChange('retailPrice', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                      errors.retailPrice ? 'border-red-500' : 'border-white/20'
                    }`}
                    placeholder="0.00"
                  />
                </div>
                {errors.retailPrice && <p className="mt-1 text-sm text-red-400">{errors.retailPrice}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Commission Rate (%) *
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="50"
                value={formData.commissionRate}
                onChange={(e) => handleInputChange('commissionRate', e.target.value)}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                  errors.commissionRate ? 'border-red-500' : 'border-white/20'
                }`}
                placeholder="5.0"
              />
              {errors.commissionRate && <p className="mt-1 text-sm text-red-400">{errors.commissionRate}</p>}
              <p className="mt-1 text-xs text-gray-400">Percentage of retail price donated to causes</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Affiliate Link *
              </label>
              <input
                type="url"
                value={formData.affiliateLink}
                onChange={(e) => handleInputChange('affiliateLink', e.target.value)}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                  errors.affiliateLink ? 'border-red-500' : 'border-white/20'
                }`}
                placeholder="https://your-store.com/product-link"
              />
              {errors.affiliateLink && <p className="mt-1 text-sm text-red-400">{errors.affiliateLink}</p>}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-4">
                Product Images * (Max 5)
              </label>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {uploadedImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-white/20"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ))}
                
                {uploadedImages.length < 5 && (
                  <label className="w-full h-32 border-2 border-dashed border-white/30 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-accent transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-400">Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      multiple
                    />
                  </label>
                )}
              </div>
              
              {errors.images && <p className="text-sm text-red-400">{errors.images}</p>}
              <p className="text-xs text-gray-400">Upload high-quality images (JPG, PNG). First image will be the main product image.</p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
                placeholder="eco-friendly, sustainable, organic"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Specifications
              </label>
              <textarea
                value={formData.specifications}
                onChange={(e) => handleInputChange('specifications', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Dimensions, materials, features, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Shipping Information
              </label>
              <textarea
                value={formData.shippingInfo}
                onChange={(e) => handleInputChange('shippingInfo', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Shipping costs, delivery times, regions covered..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Return Policy
              </label>
              <textarea
                value={formData.returnPolicy}
                onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Return conditions, time limits, refund process..."
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-white/5 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Product Summary</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-400">Name:</span> <span className="text-white">{formData.name}</span></p>
                    <p><span className="text-gray-400">Category:</span> <span className="text-white">{formData.category}</span></p>
                    <p><span className="text-gray-400">Price:</span> <span className="text-white">${formData.price}</span></p>
                    <p><span className="text-gray-400">Commission:</span> <span className="text-white">{formData.commissionRate}%</span></p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">Media & Content</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-400">Images:</span> <span className="text-white">{uploadedImages.length} uploaded</span></p>
                    <p><span className="text-gray-400">Description:</span> <span className="text-white">{formData.description.length} characters</span></p>
                  </div>
                </div>
              </div>
            </div>

            {errors.submit && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400">{errors.submit}</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-6 py-8">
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
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-poppins font-bold text-white">Add New Product</h1>
              <p className="text-gray-400">List a new product to start generating donations</p>
            </div>
          </div>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep > step.id
                    ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white'
                    : currentStep === step.id
                    ? 'bg-gradient-to-br from-accent to-primary text-white'
                    : 'bg-white/10 text-gray-400'
                }`}>
                  {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-20 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-white/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-semibold text-white">{steps[currentStep - 1].title}</h2>
            <p className="text-gray-400">{steps[currentStep - 1].description}</p>
          </div>
        </motion.div>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-8 mb-8"
        >
          {renderStepContent()}
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-between"
        >
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-6 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div className="flex items-center gap-4">
            <Link to="/partner/dashboard" className="px-6 py-3 text-gray-400 hover:text-white transition-colors">
              Save Draft
            </Link>
            
            {currentStep < 5 ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={nextStep}
                className="px-8 py-3 bg-gradient-to-r from-accent to-primary text-white rounded-xl hover:shadow-glow transition-all font-medium"
              >
                Continue
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={isLoading}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:shadow-glow transition-all font-medium disabled:opacity-50 flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Publish Product
                  </>
                )}
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
