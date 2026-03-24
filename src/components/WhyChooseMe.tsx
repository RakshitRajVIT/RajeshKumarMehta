import { motion } from "framer-motion";
import { Shield, Clock, Users, Handshake, Target, BookOpen } from "lucide-react";

const strengths = [
  { icon: Shield, title: "Unwavering Integrity", desc: "Every case is handled with the highest ethical standards and complete transparency." },
  { icon: Target, title: "Result-Oriented", desc: "Strategic planning focused on achieving the best possible outcome for every client." },
  { icon: Clock, title: "24/7 Availability", desc: "Legal emergencies don't wait — neither do I. Round-the-clock support for urgent matters." },
  { icon: Users, title: "Personalised Attention", desc: "Every client receives dedicated, one-on-one counsel tailored to their unique situation." },
  { icon: Handshake, title: "Trusted Advisor", desc: "Long-term relationships built on trust, with many clients returning for decades." },
  { icon: BookOpen, title: "Deep Expertise", desc: "Extensive knowledge across multiple legal domains backed by continuous education." },
];

const WhyChooseMe = () => (
  <section className="section-padding bg-card">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Why Choose Me</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          What Sets Me <span className="gold-text">Apart</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strengths.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex gap-4 p-6 rounded-sm border border-border hover:border-[hsl(var(--gold)/0.3)] transition-colors"
          >
            <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center shrink-0">
              <s.icon className="text-primary-foreground" size={18} />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-foreground mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseMe;
