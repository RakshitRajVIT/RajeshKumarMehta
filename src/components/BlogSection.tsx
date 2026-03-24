import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Understanding Your Rights During Police Interrogation",
    excerpt: "A comprehensive guide to your constitutional rights when facing police questioning, including the right to legal counsel and protection against self-incrimination.",
    date: "March 12, 2026",
    category: "Criminal Law",
  },
  {
    title: "RERA 2016: What Every Property Buyer Must Know",
    excerpt: "The Real Estate Regulation Act has transformed property transactions in India. Learn how RERA protects your investment and what remedies are available.",
    date: "February 28, 2026",
    category: "Real Estate",
  },
  {
    title: "Corporate Compliance in the Digital Age",
    excerpt: "With evolving regulations around data privacy and digital transactions, corporate compliance has never been more critical. An overview of key requirements.",
    date: "February 15, 2026",
    category: "Corporate Law",
  },
];

const BlogSection = () => (
  <section id="blog" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Insights</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          Legal <span className="gold-text">Blog</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-sm overflow-hidden group cursor-pointer"
          >
            <div className="h-48 gold-gradient opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-semibold text-primary">{post.category}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar size={12} />
                  {post.date}
                </span>
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
              <span className="text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Read More <ArrowRight size={14} />
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
