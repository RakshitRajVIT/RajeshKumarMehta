import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kapoor",
    role: "CEO, Kapoor Industries",
    rating: 5,
    text: "Advocate Mehta's strategic brilliance in our corporate dispute saved our company from a devastating ₹200 Cr liability. His attention to detail and courtroom presence are unmatched.",
  },
  {
    name: "Priya Sharma",
    role: "Senior Executive",
    rating: 5,
    text: "During the most difficult period of my life, Advocate Mehta handled my family case with extraordinary sensitivity and professionalism. He fought tirelessly for my rights.",
  },
  {
    name: "Dr. Anil Verma",
    role: "Medical Professional",
    rating: 5,
    text: "I was wrongfully accused in a criminal case that could have destroyed my career. Advocate Mehta secured my complete acquittal and restored my reputation.",
  },
  {
    name: "Sunita Reddy",
    role: "Real Estate Developer",
    rating: 5,
    text: "His expertise in property law is unparalleled. He resolved a decade-old land dispute that three previous lawyers couldn't. Truly exceptional.",
  },
  {
    name: "Vikram Singh",
    role: "Startup Founder",
    rating: 5,
    text: "Advocate Mehta protected our intellectual property rights with surgical precision. His knowledge of IP law and technology is remarkable for a legal professional.",
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Testimonials</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          Client <span className="gold-text">Voices</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.slice(0, 3).map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-sm p-8 relative"
          >
            <Quote className="text-primary/20 absolute top-6 right-6" size={32} />
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, idx) => (
                <Star key={idx} size={14} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
              "{t.text}"
            </p>
            <div className="border-t border-border pt-4">
              <div className="font-serif font-semibold text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
        {testimonials.slice(3).map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-sm p-8 relative"
          >
            <Quote className="text-primary/20 absolute top-6 right-6" size={32} />
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, idx) => (
                <Star key={idx} size={14} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
              "{t.text}"
            </p>
            <div className="border-t border-border pt-4">
              <div className="font-serif font-semibold text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
