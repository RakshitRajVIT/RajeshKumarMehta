import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Shield } from "lucide-react";

const credentials = [
  { icon: GraduationCap, title: "Education", desc: "LL.B. from National Law School of India, Bangalore\nLL.M. in Corporate Law, University of Delhi" },
  { icon: Award, title: "Certifications", desc: "Bar Council of India – Enrolled Advocate\nCertified Arbitrator – Indian Council of Arbitration" },
  { icon: BookOpen, title: "Memberships", desc: "Supreme Court Bar Association\nDelhi High Court Bar Association\nInternational Bar Association" },
  { icon: Shield, title: "Core Values", desc: "Integrity in every case\nClient-first approach\nRelentless pursuit of justice" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">About</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
          A Legacy of <span className="gold-text">Legal Excellence</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground leading-relaxed mb-6">
            Advocate Arjun Mehta is a seasoned legal professional with over 18 years of experience
            representing clients in the Supreme Court of India, various High Courts, and District Courts.
            Known for his meticulous preparation and commanding courtroom presence, he has successfully
            handled over 2,500 cases across diverse legal domains.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            His practice spans criminal defence, corporate litigation, family law, civil disputes,
            and intellectual property rights. He believes that every individual deserves access to
            competent legal representation, regardless of the complexity of their case.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Beyond the courtroom, Advocate Mehta is a published legal scholar, guest lecturer at
            premier law schools, and an active contributor to legal reform initiatives. His mission
            is to uphold the rule of law while ensuring that justice is both accessible and equitable.
          </p>

          <a
            href="/cv-arjun-mehta.pdf"
            download
            className="mt-8 inline-flex items-center gap-2 border border-primary/30 text-primary px-6 py-3 rounded-sm font-medium hover:bg-primary/10 transition-colors"
          >
            <BookOpen size={18} />
            Download CV
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {credentials.map((cred, i) => (
            <motion.div
              key={cred.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-sm p-6"
            >
              <cred.icon className="text-primary mb-3" size={24} />
              <h3 className="font-serif font-semibold text-foreground mb-2">{cred.title}</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{cred.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
