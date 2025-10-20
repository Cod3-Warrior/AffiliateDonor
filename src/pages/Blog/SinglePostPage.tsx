import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, ArrowLeft, Share2, Heart } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import blogPosts from '../../data/blogPosts.json';

export default function SinglePostPage() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-poppins font-bold mb-4">Post Not Found</h1>
          <p className="text-gray-400 mb-8">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back to Blog Button */}
      <div className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <article className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Cover Image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-96 rounded-2xl overflow-hidden mb-8"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30"></div>
            <div className="w-full h-full bg-gray-800 flex items-center justify-center">
              <div className="text-6xl">📘</div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {post.tags.map((tag, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl md:text-5xl font-poppins font-bold mb-6"
          >
            {post.title}
          </motion.h1>

          {/* Meta Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 text-gray-400 mb-12 pb-8 border-b border-white/10"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-bold">
                {post.author.charAt(0)}
              </span>
              <span>By {post.author}</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="prose prose-invert max-w-none"
          >
            <p className="text-xl text-gray-300 mb-8 font-inter">
              {post.excerpt}
            </p>
            
            <div className="space-y-6 text-gray-300 font-inter">
              {post.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-12 pt-8 border-t border-white/10"
          >
            <button className="flex items-center gap-2 glass px-6 py-3 rounded-lg hover:bg-white/20 transition-colors">
              <Heart className="w-5 h-5" />
              <span>Like</span>
            </button>
            <button className="flex items-center gap-2 glass px-6 py-3 rounded-lg hover:bg-white/20 transition-colors">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </motion.div>
        </div>
      </article>
    </div>
  );
}
