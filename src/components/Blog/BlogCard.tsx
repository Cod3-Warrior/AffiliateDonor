import { motion } from 'framer-motion';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  tags: string[];
  excerpt: string;
  coverImage: string;
  readTime: string;
}

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden group"
    >
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
          <div className="text-4xl">📘</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <Link to={`/blog/${post.id}`}>
          <motion.h3 
            className="text-xl font-poppins font-semibold mb-3 group-hover:text-primary transition-colors"
            whileHover={{ x: 5 }}
          >
            {post.title}
          </motion.h3>
        </Link>

        <p className="text-gray-400 mb-4">{post.excerpt}</p>

        <div className="flex flex-wrap items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
          <Link 
            to={`/blog/${post.id}`}
            className="font-medium text-primary hover:text-accent hover:underline transition-colors"
          >
            Read more →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
