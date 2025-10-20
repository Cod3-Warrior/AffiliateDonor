import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles,
  HelpCircle,
  ShoppingBag,
  Heart,
  Users,
  ChevronDown,
  Minimize2
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
}

interface QuickReply {
  text: string;
  response: string;
  category?: string;
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickReplies: QuickReply[] = [
    { text: "How do donations work?", response: "Great question! When you shop through our partner retailers, they pay us a commission for referring you. We then donate 100% of that commission to your chosen causes. It's completely free for you - just shop as normal and create impact!", category: "donations" },
    { text: "How to become a partner?", response: "To become a verified partner, you'll need to submit an application with your organization details, upload verification documents, and go through our approval process. Once verified, you'll get access to our partner dashboard and can start listing products. Would you like me to guide you to the application page?", category: "partners" },
    { text: "Track my impact", response: "You can track your impact in real-time through your donor dashboard! You'll see total donations generated, causes supported, impact stories, and detailed analytics. You can also use our Impact Simulator to visualize how different donation amounts create change.", category: "impact" },
    { text: "Account issues", response: "I can help with various account issues! Are you having trouble with login, updating your profile, changing your cause preferences, or something else? Let me know the specific issue and I'll guide you through the solution.", category: "account" },
    { text: "Browse causes", response: "We support amazing causes across categories like Clean Water, Education, Healthcare, Environment, Housing, and Food Security. Each cause is verified and provides regular impact updates. Would you like me to show you some popular causes or help you find ones matching your interests?", category: "causes" },
    { text: "Shopping help", response: "I can help you navigate our shopping platform! You can browse by category, filter by commission rates, find eco-friendly products, or discover new ethical brands. Our partner retailers offer everything from fashion to electronics. What are you looking to shop for?", category: "shopping" }
  ];

  const contextualResponses: Record<string, string> = {
    "hello": "Hi there! 👋 I'm your AI assistant here to help with anything related to AffiliateDonor. Whether you need help with donations, partnerships, or just want to learn more about creating impact through shopping, I'm here for you!",
    "thanks": "You're very welcome! 😊 I'm always here to help. Is there anything else you'd like to know about AffiliateDonor?",
    "help": "I'm here to help! I can assist you with:\n• Understanding how donations work\n• Becoming a partner organization\n• Tracking your impact\n• Account and shopping issues\n• Finding the right causes to support\n\nWhat would you like to know more about?",
    "impact": "Impact is at the heart of everything we do! 💪 Through our platform, your everyday purchases generate donations for causes you care about. You can track your real-time impact, see exactly how your contributions are used, and even simulate potential impact with our Impact Simulator tool.",
    "commission": "Our commission model is transparent and simple! When you shop through our partner links, retailers pay us a small commission (typically 2-15% depending on the product category). We then donate 100% of that commission to your chosen causes. You pay the same price, but your purchase creates positive change!",
    "verification": "Partner verification ensures all organizations on our platform are legitimate and impactful. We review registration documents, financial transparency, mission alignment, and track record. Verified partners get a special badge and access to our full partner dashboard with analytics and listing tools.",
    "causes": "We work with verified causes across 6 main categories:\n🌊 Clean Water - Providing access to safe drinking water\n📚 Education - Supporting literacy and learning\n🏥 Healthcare - Funding medical care and research\n🌳 Environment - Conservation and climate action\n🏠 Housing - Safe shelter and housing assistance\n🍽️ Food Security - Nutrition and food access"
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message when first opened
      const welcomeMessage: Message = {
        id: '1',
        type: 'bot',
        content: "Hello! I'm your AffiliateDonor AI assistant. I'm here to help you navigate our platform, understand how donations work, and maximize your impact. How can I assist you today?",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Check for exact matches in contextual responses
    for (const [key, response] of Object.entries(contextualResponses)) {
      if (message.includes(key)) {
        return response;
      }
    }

    // Check for quick reply matches
    const matchingReply = quickReplies.find(reply => 
      message.includes(reply.text.toLowerCase()) || 
      reply.text.toLowerCase().includes(message)
    );
    
    if (matchingReply) {
      return matchingReply.response;
    }

    // Pattern matching for common queries
    if (message.includes('signup') || message.includes('sign up') || message.includes('register')) {
      return "You can sign up as either a Donor or Partner! Donors can start shopping and generating donations immediately, while Partners need to go through verification. Visit our authentication page to get started - would you like me to guide you there?";
    }

    if (message.includes('login') || message.includes('sign in')) {
      return "You can log in through our authentication page. We have separate login portals for Donors and Partners. If you're having trouble accessing your account, I can help troubleshoot or guide you through password recovery.";
    }

    if (message.includes('dashboard')) {
      return "Our dashboards are designed to give you comprehensive insights! Donors see impact statistics, donation history, and supported causes. Partners get business metrics, sales analytics, and impact reports. Both dashboards include access to our Impact Simulator tool.";
    }

    if (message.includes('shop') || message.includes('product')) {
      return "Our shopping platform features ethical retailers across many categories! You'll find eco-friendly products, sustainable fashion, innovative tech, and more. Every purchase automatically generates donations - no extra steps needed. Want me to recommend some popular categories?";
    }

    if (message.includes('partner') && (message.includes('verify') || message.includes('verification'))) {
      return "Partner verification typically takes 3-5 business days. We review your organization's legal status, mission alignment, and documentation. Once verified, you'll receive a confirmation email and can access the full partner dashboard. Need help with your application?";
    }

    // Default response
    return "I understand you're asking about that topic! While I try to help with most questions, I might not have a specific answer. You can:\n• Browse our Help Center for detailed guides\n• Contact our support team for personalized help\n• Try rephrasing your question\n\nIs there something specific about donations, partnerships, or impact tracking I can help with?";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setShowQuickReplies(false);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateResponse(inputValue),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickReply = (reply: QuickReply) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: reply.text,
      timestamp: new Date()
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      content: reply.response,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setShowQuickReplies(false);
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'donations': return Heart;
      case 'partners': return Users;
      case 'shopping': return ShoppingBag;
      case 'impact': return Sparkles;
      default: return HelpCircle;
    }
  };

  return (
    <>
      {/* Chat Widget Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full shadow-glow flex items-center justify-center z-50 group"
          >
            <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-accent rounded-full opacity-30"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? 60 : 500
            }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-6 right-6 w-96 bg-gray-900/95 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-gradient-to-r from-accent/20 to-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">AI Assistant</h3>
                  <p className="text-xs text-gray-400">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isMinimized ? 'rotate-180' : ''}`} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="h-80 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.type === 'user' 
                          ? 'bg-gradient-to-br from-blue-500 to-cyan-500' 
                          : 'bg-gradient-to-br from-accent to-primary'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="w-4 h-4 text-white" />
                        ) : (
                          <Bot className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className={`max-w-[80%] p-3 rounded-2xl ${
                        message.type === 'user'
                          ? 'bg-blue-500 text-white rounded-br-md'
                          : 'bg-white/10 text-gray-300 rounded-bl-md'
                      }`}>
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-white/10 p-3 rounded-2xl rounded-bl-md">
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.6, delay: i * 0.2, repeat: Infinity }}
                              className="w-2 h-2 bg-gray-400 rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Quick Replies */}
                  {showQuickReplies && messages.length <= 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="space-y-2"
                    >
                      <p className="text-xs text-gray-400 text-center">Quick options:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {quickReplies.slice(0, 6).map((reply, index) => {
                          const IconComponent = getCategoryIcon(reply.category);
                          return (
                            <motion.button
                              key={index}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.7 + index * 0.1 }}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleQuickReply(reply)}
                              className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs text-gray-300 border border-white/10 hover:border-accent/30 transition-all flex items-center gap-2"
                            >
                              <IconComponent className="w-3 h-3" />
                              <span className="truncate">{reply.text}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask me anything..."
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors text-sm"
                      disabled={isTyping}
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSendMessage}
                      disabled={isTyping || !inputValue.trim()}
                      className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center disabled:opacity-50 transition-opacity"
                    >
                      <Send className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
