import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building,
  Mail,
  Users,
  Bell,
  Shield,
  CreditCard,
  Eye,
  EyeOff,
  Save,
  Upload,
  X,
  Check,
  AlertCircle,
  Settings,
  Camera,
  DollarSign,
  Globe,
  BarChart3,
  Zap,
  UserPlus,
  Trash2,
  Smartphone,
  Link as LinkIcon,
  PieChart
} from 'lucide-react';

export default function PartnerSettings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [logoImage, setLogoImage] = useState('/images/default-logo.jpg');

  const [profileData, setProfileData] = useState({
    companyName: 'EcoRetail Co.',
    contactPerson: 'Alex Johnson',
    email: 'alex@ecoretail.com',
    phone: '+1 (555) 123-4567',
    website: 'https://ecoretail.com',
    description: 'We are a sustainable retail company committed to providing eco-friendly products that make a positive impact on the environment.',
    category: 'Retail & E-commerce',
    address: '123 Green Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    country: 'United States',
    taxId: 'EIN: 12-3456789'
  });

  const [donationSettings, setDonationSettings] = useState({
    donationPercentage: '8',
    minimumDonation: '1.00',
    causeCategories: ['Environment', 'Education'],
    payoutMethod: 'bank_transfer',
    payoutFrequency: 'monthly',
    minimumPayout: '50'
  });

  const [integrationSettings, setIntegrationSettings] = useState({
    apiKey: '',
    webhookUrl: '',
    eCommercePlatform: 'shopify',
    autoSync: true,
    productSync: true
  });

  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Alex Johnson', email: 'alex@ecoretail.com', role: 'Admin', status: 'active' },
    { id: 2, name: 'Sarah Chen', email: 'sarah@ecoretail.com', role: 'Manager', status: 'active' },
    { id: 3, name: 'Mike Wilson', email: 'mike@ecoretail.com', role: 'Staff', status: 'inactive' }
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    performanceUpdates: true,
    donationAlerts: true,
    systemNotifications: true,
    marketingEmails: false,
    smsUpdates: true,
    weeklyReports: true
  });

  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: true
  });

  const tabs = [
    { id: 'profile', label: 'Business Profile', icon: Building },
    { id: 'donations', label: 'Donations', icon: DollarSign },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const causeCategories = [
    'Environment',
    'Education',
    'Healthcare',
    'Poverty Relief',
    'Animal Welfare',
    'Arts & Culture',
    'Disaster Relief',
    'Human Rights'
  ];

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setLogoImage(imageUrl);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Success feedback
    } catch (error) {
      // Error handling
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotificationSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleCauseToggle = (cause: string) => {
    setDonationSettings(prev => ({
      ...prev,
      causeCategories: prev.causeCategories.includes(cause)
        ? prev.causeCategories.filter(c => c !== cause)
        : [...prev.causeCategories, cause]
    }));
  };

  const removeTeamMember = (id: number) => {
    setTeamMembers(prev => prev.filter(member => member.id !== id));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            {/* Company Logo */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <img
                  src={logoImage}
                  alt="Company Logo"
                  className="w-24 h-24 rounded-xl object-cover border-4 border-white/20"
                />
                <label className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-green-600 transition-colors">
                  <Camera className="w-4 h-4 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{profileData.companyName}</h3>
                <p className="text-gray-400">Partner since January 2024</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-green-400 text-sm">Verified Partner</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-6">
              {/* Business Information */}
              <div>
                <h4 className="text-lg font-medium text-white mb-4">Business Information</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={profileData.companyName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, companyName: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Contact Person
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={profileData.contactPerson}
                        onChange={(e) => setProfileData(prev => ({ ...prev, contactPerson: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Website
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        value={profileData.website}
                        onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Business Category
                    </label>
                    <select
                      value={profileData.category}
                      onChange={(e) => setProfileData(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-green-500 transition-colors"
                    >
                      <option value="Retail & E-commerce" className="bg-gray-800 text-white">Retail & E-commerce</option>
                      <option value="Technology" className="bg-gray-800 text-white">Technology</option>
                      <option value="Food & Beverage" className="bg-gray-800 text-white">Food & Beverage</option>
                      <option value="Fashion" className="bg-gray-800 text-white">Fashion</option>
                      <option value="Health & Wellness" className="bg-gray-800 text-white">Health & Wellness</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Business Description
                  </label>
                  <textarea
                    value={profileData.description}
                    onChange={(e) => setProfileData(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                    placeholder="Describe your business and mission..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-glow transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Updating Profile...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Update Business Profile
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        );

      case 'donations':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Donation & Revenue Settings</h3>
              <p className="text-gray-400 mb-6">Configure how your sales generate donations for causes.</p>

              <div className="space-y-6">
                {/* Donation Percentage */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    Donation Configuration
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Donation Percentage (%)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={donationSettings.donationPercentage}
                        onChange={(e) => setDonationSettings(prev => ({ ...prev, donationPercentage: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                      <p className="mt-1 text-xs text-gray-400">Percentage of each sale donated to causes</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Minimum Donation ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        value={donationSettings.minimumDonation}
                        onChange={(e) => setDonationSettings(prev => ({ ...prev, minimumDonation: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                      <p className="mt-1 text-xs text-gray-400">Minimum donation amount per transaction</p>
                    </div>
                  </div>
                </div>

                {/* Cause Categories */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-green-400" />
                    Supported Causes
                  </h4>
                  <p className="text-gray-400 mb-4">Select the causes your donations will support:</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    {causeCategories.map((cause) => (
                      <button
                        key={cause}
                        onClick={() => handleCauseToggle(cause)}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          donationSettings.causeCategories.includes(cause)
                            ? 'bg-green-500/20 border-green-500/50 text-green-400'
                            : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {cause}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payout Settings */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-green-400" />
                    Payout Settings
                  </h4>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Payout Method
                      </label>
                      <select
                        value={donationSettings.payoutMethod}
                        onChange={(e) => setDonationSettings(prev => ({ ...prev, payoutMethod: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-green-500 transition-colors"
                      >
                        <option value="bank_transfer" className="bg-gray-800 text-white">Bank Transfer</option>
                        <option value="paypal" className="bg-gray-800 text-white">PayPal</option>
                        <option value="check" className="bg-gray-800 text-white">Check</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Payout Frequency
                      </label>
                      <select
                        value={donationSettings.payoutFrequency}
                        onChange={(e) => setDonationSettings(prev => ({ ...prev, payoutFrequency: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-green-500 transition-colors"
                      >
                        <option value="weekly" className="bg-gray-800 text-white">Weekly</option>
                        <option value="monthly" className="bg-gray-800 text-white">Monthly</option>
                        <option value="quarterly" className="bg-gray-800 text-white">Quarterly</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Minimum Payout ($)
                      </label>
                      <input
                        type="number"
                        min="10"
                        value={donationSettings.minimumPayout}
                        onChange={(e) => setDonationSettings(prev => ({ ...prev, minimumPayout: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Donation Impact Preview */}
                <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4">Donation Impact Preview</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">$1,247</div>
                      <div className="text-sm text-gray-400">This Month's Donations</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">18</div>
                      <div className="text-sm text-gray-400">Causes Supported</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">2,891</div>
                      <div className="text-sm text-gray-400">People Impacted</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'integrations':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Integrations & API</h3>
              <p className="text-gray-400 mb-6">Connect your eCommerce platform and automate your donation process.</p>

              <div className="space-y-6">
                {/* API Settings */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-green-400" />
                    API Configuration
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        API Key
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="password"
                          value={integrationSettings.apiKey}
                          onChange={(e) => setIntegrationSettings(prev => ({ ...prev, apiKey: e.target.value }))}
                          className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                          placeholder="Enter your API key"
                        />
                        <button className="px-4 py-3 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                          Generate
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Webhook URL
                      </label>
                      <input
                        type="url"
                        value={integrationSettings.webhookUrl}
                        onChange={(e) => setIntegrationSettings(prev => ({ ...prev, webhookUrl: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                        placeholder="https://your-site.com/webhook"
                      />
                    </div>
                  </div>
                </div>

                {/* E-commerce Integration */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                    <LinkIcon className="w-5 h-5 text-green-400" />
                    E-commerce Platform
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Platform
                      </label>
                      <select
                        value={integrationSettings.eCommercePlatform}
                        onChange={(e) => setIntegrationSettings(prev => ({ ...prev, eCommercePlatform: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-green-500 transition-colors"
                      >
                        <option value="shopify" className="bg-gray-800 text-white">Shopify</option>
                        <option value="woocommerce" className="bg-gray-800 text-white">WooCommerce</option>
                        <option value="bigcommerce" className="bg-gray-800 text-white">BigCommerce</option>
                        <option value="custom" className="bg-gray-800 text-white">Custom API</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button className="w-full py-3 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                        Connect Platform
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sync Settings */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="font-medium text-white mb-4">Synchronization Settings</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-white">Auto Sync Products</h5>
                        <p className="text-sm text-gray-400">Automatically sync product catalog from your store</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={integrationSettings.autoSync}
                          onChange={(e) => setIntegrationSettings(prev => ({ ...prev, autoSync: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-white">Product Sync</h5>
                        <p className="text-sm text-gray-400">Sync product data for donation calculations</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={integrationSettings.productSync}
                          onChange={(e) => setIntegrationSettings(prev => ({ ...prev, productSync: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'team':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Team Management</h3>
              <p className="text-gray-400 mb-6">Manage team members and their access to your partner account.</p>

              <div className="space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.id} className="bg-white/5 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{member.name}</h4>
                        <p className="text-sm text-gray-400">{member.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        member.status === 'active'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {member.role}
                      </span>

                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-white transition-colors">
                          Edit
                        </button>
                        <button
                          onClick={() => removeTeamMember(member.id)}
                          className="p-2 text-red-400 hover:text-red-300 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <button className="w-full py-3 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors flex items-center justify-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Invite Team Member
                </button>
              </div>
            </div>
          </motion.div>
        );

      case 'notifications':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Notification Preferences</h3>
              <p className="text-gray-400 mb-6">Choose how you want to be notified about your business performance and donations.</p>

              <div className="space-y-6">
                {[
                  { key: 'performanceUpdates', label: 'Performance Updates', description: 'Weekly/monthly performance reports', icon: BarChart3 },
                  { key: 'donationAlerts', label: 'Donation Alerts', description: 'Real-time notifications for new donations', icon: DollarSign },
                  { key: 'systemNotifications', label: 'System Notifications', description: 'Platform updates and maintenance alerts', icon: Bell },
                  { key: 'marketingEmails', label: 'Marketing Emails', description: 'Promotional offers and partnership opportunities', icon: Mail },
                  { key: 'smsUpdates', label: 'SMS Updates', description: 'Important updates via text message', icon: Smartphone },
                  { key: 'weeklyReports', label: 'Weekly Reports', description: 'Comprehensive weekly business reports', icon: BarChart3 }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <setting.icon className="w-5 h-5 text-green-400" />
                      <div>
                        <h4 className="font-medium text-white">{setting.label}</h4>
                        <p className="text-sm text-gray-400">{setting.description}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings[setting.key as keyof typeof notificationSettings]}
                        onChange={(e) => handleNotificationChange(setting.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'security':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Security Settings</h3>
              <p className="text-gray-400 mb-6">Keep your business account secure and manage access.</p>

              {/* Change Password */}
              <div className="bg-white/5 rounded-xl p-6 mb-6">
                <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Change Password
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={securityData.currentPassword}
                        onChange={(e) => setSecurityData(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="w-full pr-12 pl-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          value={securityData.newPassword}
                          onChange={(e) => setSecurityData(prev => ({ ...prev, newPassword: e.target.value }))}
                          className="w-full pr-12 pl-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                          placeholder="Enter new password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={securityData.confirmPassword}
                        onChange={(e) => setSecurityData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>

                  <button className="px-6 py-2 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                    Update Password
                  </button>
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div className="bg-white/5 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      Two-Factor Authentication
                    </h4>
                    <p className="text-sm text-gray-400 mt-1">Add an extra layer of security to your business account</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {securityData.twoFactorEnabled && (
                      <div className="flex items-center gap-2 text-green-400 text-sm">
                        <Check className="w-4 h-4" />
                        Enabled
                      </div>
                    )}
                    <button className="px-4 py-2 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                      {securityData.twoFactorEnabled ? 'Disable' : 'Enable'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Device Management */}
              <div className="bg-white/5 rounded-xl p-6">
                <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-green-400" />
                  Active Sessions
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white font-medium">Current Session</p>
                      <p className="text-sm text-gray-400">Chrome on Windows • San Francisco, CA</p>
                    </div>
                    <span className="text-green-400 text-sm">Active now</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-gray-300">Mobile App</p>
                      <p className="text-sm text-gray-400">iPhone • San Francisco, CA</p>
                    </div>
                    <button className="text-red-400 hover:text-red-300 text-sm">
                      Revoke
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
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

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-poppins font-bold text-white">Partner Settings</h1>
              <p className="text-gray-400">Manage your business profile, set donation percentages, and control integrations with your eCommerce site.</p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-4 sticky top-24">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ x: 5 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <tab.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium text-xs lg:text-sm">{tab.label}</span>
                  </motion.button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-4">
            <div className="glass rounded-2xl p-8">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
