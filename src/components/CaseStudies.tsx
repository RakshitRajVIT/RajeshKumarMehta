import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    title: "Corporate Fraud Defence — ₹500 Cr Case",
    category: "Corporate Law",
    problem: "A leading MNC faced allegations of financial fraud amounting to ₹500 Crores, with potential criminal liability for senior executives.",
    approach: "Conducted exhaustive forensic analysis, challenged prosecution evidence, and presented a watertight defence strategy across 47 hearings.",
    outcome: "Complete acquittal of all executives. Company reputation restored. Case became a reference for corporate defence strategy.",
  },
  {
    title: "Landmark Tenant Rights Verdict",
    category: "Civil Litigation",
    problem: "Hundreds of tenants faced illegal eviction from a heritage property in central Delhi, with minimal legal recourse under existing interpretations.",
    approach: "Filed a public interest petition challenging the constitutional validity of the eviction notices. Argued fundamental rights under Articles 19 and 21.",
    outcome: "Delhi High Court ruled in favour, establishing a new precedent for tenant protections. Judgment cited in 30+ subsequent cases.",
  },
  {
    title: "IP Theft — Technology Startup",
    category: "Intellectual Property",
    problem: "A tech startup's proprietary algorithm was stolen by a former employee who launched a competing product.",
    approach: "Secured emergency injunction within 48 hours. Filed comprehensive IP theft suit with forensic digital evidence.",
    outcome: "Permanent injunction granted. ₹12 Cr in damages awarded. Competitor product removed from market.",
  },
];

const CaseStudies = () => (
  <section id="cases" className="section-padding bg-card">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Case Studies</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          Landmark <span className="gold-text">Cases</span>
        </h2>
      </motion.div>

      <div className="space-y-8">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-sm p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-6">
              <span className="text-xs font-semibold text-primary-foreground gold-gradient px-3 py-1 rounded-sm w-fit">
                {c.category}
              </span>
              <h3 className="font-serif text-xl font-bold text-foreground">{c.title}</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: "The Challenge", content: c.problem },
                { label: "Our Approach", content: c.approach },
                { label: "The Outcome", content: c.outcome },
              ].map((section) => (
                <div key={section.label}>
                  <div className="flex items-center gap-2 mb-2">
                    <ArrowRight size={14} className="text-primary" />
                    <span className="text-sm font-semibold text-primary">{section.label}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CaseStudies;
