import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense, useState, useEffect } from "react";
import Navbar from "./components/organisms/Navbar";
import Footer from "./components/organisms/Footer";
import { ThemeProvider } from "./context/ThemeContext";
import ScrollToTop from "./components/navigation/ScrollToTop";
import { fadeTransitionVariants } from "./utils/motionVariants";
import { ArrowUp } from "lucide-react";
import AIChatWidget from './components/Chat/AIChatWidget';
import ProtectedRoute from "./routes/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

// Lazy load pages for better performance
const HomePage = lazy(() => import("./pages/Home/HomePage"));
const ShopPage = lazy(() => import("./pages/Shop/ShopPage"));
const CausePage = lazy(() => import("./pages/Cause/CausePage"));
const CauseDetails = lazy(() => import("./pages/Cause/CauseDetails"));
const MerchPage = lazy(() => import("./pages/Merch/MerchPage"));
const DashboardPage = lazy(() => import("./pages/Dashboard/DashboardPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Platform pages
const HowItWorksPage = lazy(() => import("./pages/Platform/HowItWorksPage"));

// Company pages
const AboutUsPage = lazy(() => import("./pages/Company/AboutUsPage"));
const MissionPage = lazy(() => import("./pages/Company/MissionPage"));
const PartnersPage = lazy(() => import("./pages/Company/PartnersPage"));

// Blog pages
const BlogPage = lazy(() => import("./pages/Blog/BlogPage"));
const SinglePostPage = lazy(() => import("./pages/Blog/SinglePostPage"));

// Support pages
const HelpCenterPage = lazy(() => import("./pages/Support/HelpCenterPage"));
const ContactUsPage = lazy(() => import("./pages/Support/ContactUsPage"));
const FAQPage = lazy(() => import("./pages/Support/FAQPage"));
const LegalPage = lazy(() => import("./pages/Support/LegalPage"));

// Auth pages
const AuthLandingPage = lazy(() => import("./pages/Auth/AuthLandingPage"));
const DonorSignupPage = lazy(() => import("./pages/Auth/DonorSignupPage"));
const PartnerSignupPage = lazy(() => import("./pages/Auth/PartnerSignupPage"));
const DonorLoginPage = lazy(() => import("./pages/Auth/DonorLoginPage"));
const PartnerLoginPage = lazy(() => import("./pages/Auth/PartnerLoginPage"));

// Dashboard pages
const DonorDashboard = lazy(() => import("./pages/Dashboard/DonorDashboard"));
const PartnerDashboard = lazy(() => import("./pages/Dashboard/PartnerDashboard"));
const AdminDashboard = lazy(() => import("./pages/Admin/AdminPage"));

// Tool pages
const ImpactSimulator = lazy(() => import("./pages/Tools/ImpactSimulator"));

// Partner pages
const AddProductPage = lazy(() => import("./pages/Partner/AddProductPage"));
const AnalyticsPage = lazy(() => import("./pages/Partner/AnalyticsPage"));

// Settings pages
const AccountSettings = lazy(() => import("./pages/Settings/AccountSettings"));
const DonorSettings = lazy(() => import("./pages/Settings/DonorSettings"));
const PartnerSettings = lazy(() => import("./pages/Settings/PartnerSettings"));

// Loading component
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
      />
    </div>
  );
}

// Page transition wrapper
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={fadeTransitionVariants}
    >
      {children}
    </motion.div>
  );
}

function DashboardRedirect() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (user.role === "partner") {
    return <Navigate to="/partner/dashboard" replace />;
  }

  return <Navigate to="/donor/dashboard" replace />;
}

export default function App() {
  const location = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen bg-background text-white">
        <Navbar />
        <main className="flex-grow pt-16">
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <ScrollToTop />
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              } />
              <Route path="/causes" element={
                <PageTransition>
                  <CausePage />
                </PageTransition>
              } />
              <Route path="/causes/:id" element={
                <PageTransition>
                  <CauseDetails />
                </PageTransition>
              } />
              <Route path="/shop" element={
                <PageTransition>
                  <ShopPage />
                </PageTransition>
              } />
              <Route path="/merch" element={
                <PageTransition>
                  <MerchPage />
                </PageTransition>
              } />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardRedirect />
                  </ProtectedRoute>
                }
              />
              
              {/* Platform routes */}
              <Route path="/how-it-works" element={
                <PageTransition>
                  <HowItWorksPage />
                </PageTransition>
              } />
              
              {/* Company routes */}
              <Route path="/about" element={
                <PageTransition>
                  <AboutUsPage />
                </PageTransition>
              } />
              <Route path="/mission" element={
                <PageTransition>
                  <MissionPage />
                </PageTransition>
              } />
              <Route path="/partners" element={
                <PageTransition>
                  <PartnersPage />
                </PageTransition>
              } />
              
              {/* Blog routes */}
              <Route path="/blog" element={
                <PageTransition>
                  <BlogPage />
                </PageTransition>
              } />
              <Route path="/blog/:id" element={
                <PageTransition>
                  <SinglePostPage />
                </PageTransition>
              } />
              
              {/* Support routes */}
              <Route path="/support/help" element={
                <PageTransition>
                  <HelpCenterPage />
                </PageTransition>
              } />
              <Route path="/support/contact" element={
                <PageTransition>
                  <ContactUsPage />
                </PageTransition>
              } />
              <Route path="/support/faq" element={
                <PageTransition>
                  <FAQPage />
                </PageTransition>
              } />
              <Route path="/support/legal" element={
                <PageTransition>
                  <LegalPage />
                </PageTransition>
              } />
              
              {/* Auth routes */}
              <Route path="/auth" element={
                <PageTransition>
                  <AuthLandingPage />
                </PageTransition>
              } />
              <Route path="/auth/donor/signup" element={
                <PageTransition>
                  <DonorSignupPage />
                </PageTransition>
              } />
              <Route path="/auth/donor/login" element={
                <PageTransition>
                  <DonorLoginPage />
                </PageTransition>
              } />
              <Route path="/auth/partner/signup" element={
                <PageTransition>
                  <PartnerSignupPage />
                </PageTransition>
              } />
              <Route path="/auth/partner/login" element={
                <PageTransition>
                  <PartnerLoginPage />
                </PageTransition>
              } />
              
              {/* Dashboard routes */}
              <Route
                path="/donor/dashboard"
                element={
                  <ProtectedRoute roles={["donor", "admin"]}>
                    <PageTransition>
                      <DonorDashboard />
                    </PageTransition>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/partner/dashboard"
                element={
                  <ProtectedRoute roles={["partner", "admin"]}>
                    <PageTransition>
                      <PartnerDashboard />
                    </PageTransition>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <PageTransition>
                      <AdminDashboard />
                    </PageTransition>
                  </ProtectedRoute>
                }
              />
              
              {/* Tool routes */}
              <Route path="/impact-simulator" element={
                <PageTransition>
                  <ImpactSimulator />
                </PageTransition>
              } />
              
              {/* Partner specific routes */}
              <Route path="/partner/products/add" element={
                <PageTransition>
                  <AddProductPage />
                </PageTransition>
              } />
              <Route path="/partner/analytics" element={
                <PageTransition>
                  <AnalyticsPage />
                </PageTransition>
              } />
              
              {/* Settings routes */}
              <Route path="/donor/settings" element={
                <PageTransition>
                  <DonorSettings />
                </PageTransition>
              } />
              <Route path="/partner/settings" element={
                <PageTransition>
                  <PartnerSettings />
                </PageTransition>
              } />
              <Route path="/settings" element={
                <PageTransition>
                  <AccountSettings />
                </PageTransition>
              } />
              
              <Route path="/404" element={
                <PageTransition>
                  <NotFound />
                </PageTransition>
              } />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
      
      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-8 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-glow z-40"
        >
          <ArrowUp className="w-5 h-5 text-white" />
        </motion.button>
      )}
      
      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  </ThemeProvider>
);
}
