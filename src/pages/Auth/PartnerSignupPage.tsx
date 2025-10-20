import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Handshake, Eye, EyeOff, ArrowLeft, Send, Mail, Lock, Building, User, Globe, Upload, FileText } from 'lucide-react';

export default function PartnerSignupPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPersonName: '',
    officialEmail: '',
    password: '',
    organizationType: '',
    organizationWebsite: '',
    description: '',
    verificationDocuments: null as File | null
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const organizationTypes = [
    'NGO',
    'Charity',
    'Medical',
    'Environmental',
    'Educational',
    'Human Rights',
    'Animal Welfare',
    'Religious',
    'Community Organization',
    'Social Enterprise',
    'Other'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, verificationDocuments: 'File size must be less than 10MB' }));
        return;
      }
      
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, verificationDocuments: 'Please upload PDF, JPEG, or PNG files only' }));
        return;
      }

      setFormData(prev => ({ ...prev, verificationDocuments: file }));
      setErrors(prev => ({ ...prev, verificationDocuments: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required';
    }

    if (!formData.contactPersonName.trim()) {
      newErrors.contactPersonName = 'Contact person name is required';
    }

    if (!formData.officialEmail.trim()) {
      newErrors.officialEmail = 'Official email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.officialEmail)) {
      newErrors.officialEmail = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.organizationType) {
      newErrors.organizationType = 'Organization type is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Organization description is required';
    } else if (formData.description.length < 50) {
      newErrors.description = 'Description must be at least 50 characters';
    }

    if (formData.organizationWebsite && !/^https?:\/\/.+/.test(formData.organizationWebsite)) {
      newErrors.organizationWebsite = 'Please enter a valid website URL (include http:// or https://)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call for partner application
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Success - redirect to verification pending page
      navigate('/auth/partner/verification-pending');
    } catch (error) {
      console.error('Application submission failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl"
          >
            {/* Back Button */}
            <Link to="/auth" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to options
            </Link>

            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center">
                  <Handshake className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-poppins font-bold text-white">Apply for Partner Verification</h1>
                  <p className="text-gray-400">Join our network of ethical organizations</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Organization Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Organization Name *
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.organizationName}
                      onChange={(e) => handleInputChange('organizationName', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                        errors.organizationName ? 'border-error' : 'border-white/20'
                      }`}
                      placeholder="Enter your organization name"
                    />
                  </div>
                  {errors.organizationName && (
                    <p className="mt-1 text-sm text-error">{errors.organizationName}</p>
                  )}
                </div>

                {/* Contact Person Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Contact Person Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.contactPersonName}
                      onChange={(e) => handleInputChange('contactPersonName', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                        errors.contactPersonName ? 'border-error' : 'border-white/20'
                      }`}
                      placeholder="Primary contact person"
                    />
                  </div>
                  {errors.contactPersonName && (
                    <p className="mt-1 text-sm text-error">{errors.contactPersonName}</p>
                  )}
                </div>

                {/* Official Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Official Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={formData.officialEmail}
                      onChange={(e) => handleInputChange('officialEmail', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                        errors.officialEmail ? 'border-error' : 'border-white/20'
                      }`}
                      placeholder="organization@example.com"
                    />
                  </div>
                  {errors.officialEmail && (
                    <p className="mt-1 text-sm text-error">{errors.officialEmail}</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                        errors.password ? 'border-error' : 'border-white/20'
                      }`}
                      placeholder="Create a strong password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-error">{errors.password}</p>
                  )}
                </div>

                {/* Organization Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Organization Type *
                  </label>
                  <select
                    value={formData.organizationType}
                    onChange={(e) => handleInputChange('organizationType', e.target.value)}
                    className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white focus:outline-none focus:border-accent transition-colors ${
                      errors.organizationType ? 'border-error' : 'border-white/20'
                    }`}
                  >
                    <option value="" className="bg-gray-800 text-white">Select organization type</option>
                    {organizationTypes.map(type => (
                      <option key={type} value={type} className="bg-gray-800 text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.organizationType && (
                    <p className="mt-1 text-sm text-error">{errors.organizationType}</p>
                  )}
                </div>
              </div>

              {/* Organization Website */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Organization Website (Optional)
                </label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="url"
                    value={formData.organizationWebsite}
                    onChange={(e) => handleInputChange('organizationWebsite', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                      errors.organizationWebsite ? 'border-error' : 'border-white/20'
                    }`}
                    placeholder="https://your-organization.com"
                  />
                </div>
                {errors.organizationWebsite && (
                  <p className="mt-1 text-sm text-error">{errors.organizationWebsite}</p>
                )}
              </div>

              {/* Verification Documents */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Upload Verification Documents *
                </label>
                <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                  errors.verificationDocuments ? 'border-error' : 'border-white/20 hover:border-accent/50'
                }`}>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="verification-upload"
                  />
                  <label htmlFor="verification-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-400 mb-1">
                      {formData.verificationDocuments 
                        ? `Selected: ${formData.verificationDocuments.name}`
                        : 'Click to upload registration certificate, tax ID, or other documents'
                      }
                    </p>
                    <p className="text-xs text-gray-500">PDF, JPEG, PNG up to 10MB</p>
                  </label>
                </div>
                {errors.verificationDocuments && (
                  <p className="mt-1 text-sm text-error">{errors.verificationDocuments}</p>
                )}
              </div>

              {/* Organization Description */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Tell us briefly what your organization does *
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={4}
                    className={`w-full pl-10 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none ${
                      errors.description ? 'border-error' : 'border-white/20'
                    }`}
                    placeholder="Describe your organization's mission, activities, and impact. Minimum 50 characters."
                  />
                </div>
                <div className="flex justify-between mt-1">
                  {errors.description && (
                    <p className="text-sm text-error">{errors.description}</p>
                  )}
                  <p className="text-xs text-gray-500 ml-auto">
                    {formData.description.length}/500
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-accent to-accent/80 text-white font-semibold rounded-xl hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Apply for Partner Verification
                  </>
                )}
              </motion.button>

              {/* Verification Info */}
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
                <h3 className="font-semibold text-accent mb-2">Verification Process</h3>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Our admin team will review your application within 3-5 business days</li>
                  <li>• We'll verify your uploaded documents and organization details</li>
                  <li>• Approved partners receive a "Verified Partner" badge</li>
                  <li>• You'll be notified via email about the verification status</li>
                </ul>
              </div>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Already have an account?{' '}
                <Link to="/auth/partner/login" className="text-accent hover:text-primary transition-colors">
                  Log in here
                </Link>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Visual */}
        <div className="hidden lg:flex flex-1 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-primary/20 to-accent/30" />
          
          <div className="relative z-10 flex items-center justify-center p-12 text-center">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-8"
              >
                <Handshake className="w-16 h-16 text-white" />
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-4xl font-poppins font-bold text-white mb-6"
              >
                Join Our Partner Network
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-xl text-gray-300 leading-relaxed"
              >
                Become a verified partner and connect with conscious consumers who care about making a positive impact through their purchases.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
