import { motion } from "framer-motion";
import { Trophy, Briefcase, Star, TrendingUp } from "lucide-react";

const milestones = [
  { icon: Briefcase, value: "18+", label: "Years of Practice", desc: "Active practice across Supreme Court, High Courts, and District Courts" },
  { icon: Trophy, value: "2,500+", label: "Cases Handled", desc: "Successfully resolved cases across criminal, civil, and corporate law" },
  { icon: Star, value: "15+", label: "Awards & Recognitions", desc: "Including Best Advocate Award by Delhi Bar Association (2019)" },
  { icon: TrendingUp, value: "98%", label: "Client Satisfaction", desc: "Consistently high ratings from clients and peers alike" },
];

const achievements = [
  "Successfully defended a multinational corporation in a ₹500 Cr fraud case before the Supreme Court",
  "Secured landmark judgment on tenant rights that set precedent in Delhi High Court",
  "Led pro bono initiative providing legal aid to 1,000+ underserved families",
  "Published 25+ research papers on constitutional law and criminal justice reform",
  "Appointed as legal advisor to three Fortune 500 companies operating in India",
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Track Record</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          Experience & <span className="gold-text">Achievements</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {milestones.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-sm p-6 text-center"
          >
            <m.icon className="text-primary mx-auto mb-3" size={28} />
            <div className="font-serif text-3xl font-bold gold-text mb-1">{m.value}</div>
            <div className="font-semibold text-foreground text-sm mb-2">{m.label}</div>
            <p className="text-xs text-muted-foreground">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-sm p-8 md:p-12"
      >
        <h3 className="font-serif text-2xl font-bold mb-6">Notable Achievements</h3>
        <ul className="space-y-4">
          {achievements.map((a, i) => (
            <li key={i} className="flex gap-3 items-start">
              <div className="w-2 h-2 rounded-full gold-gradient mt-2 shrink-0" />
              <span className="text-muted-foreground">{a}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);

export default ExperienceSection;
