import { motion } from "framer-motion";
import { Gavel, Building2, Users, Scale, Lightbulb, FileText } from "lucide-react";

const areas = [
  { icon: Gavel, title: "Criminal Law", desc: "Aggressive defence in criminal matters including white-collar crimes, bail applications, and trial advocacy before all courts." },
  { icon: Building2, title: "Corporate Law", desc: "Comprehensive corporate counsel covering mergers, compliance, contract disputes, and regulatory matters." },
  { icon: Users, title: "Family Law", desc: "Sensitive handling of divorce, custody, maintenance, and domestic violence cases with compassion and discretion." },
  { icon: Scale, title: "Civil Litigation", desc: "Strategic representation in property disputes, recovery suits, injunctions, and constitutional petitions." },
  { icon: Lightbulb, title: "Intellectual Property", desc: "Protection of patents, trademarks, copyrights, and trade secrets through registration and enforcement." },
  { icon: FileText, title: "Real Estate Law", desc: "Expert guidance on property transactions, title verification, RERA compliance, and land acquisition disputes." },
];

const PracticeAreas = () => (
  <section id="services" className="section-padding bg-card">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Practice Areas</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          Areas of <span className="gold-text">Expertise</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {areas.map((area, i) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group glass-card rounded-sm p-8 hover:border-[hsl(var(--gold)/0.4)] transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-sm gold-gradient flex items-center justify-center mb-5">
              <area.icon className="text-primary-foreground" size={22} />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-3">{area.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{area.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PracticeAreas;
