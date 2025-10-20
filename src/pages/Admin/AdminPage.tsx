import { motion } from "framer-motion";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8"
        >
          <h1 className="text-3xl font-poppins font-bold text-white mb-4">
            Admin Dashboard
          </h1>
          <p className="text-gray-400">
            Detailed admin analytics and payout management will appear here.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
