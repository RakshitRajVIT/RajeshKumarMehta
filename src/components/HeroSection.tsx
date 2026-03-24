import { motion } from "framer-motion";
import { Scale, ArrowRight } from "lucide-react";
import lawyerPortrait from "@/assets/lawyer-portrait.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-[hsl(var(--gold)/0.05)]" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[hsl(var(--gold)/0.03)] to-transparent" />

      <div className="container mx-auto relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Scale className="text-primary" size={20} />
              <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">
                Advocate & Legal Counsel
              </span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Advocate{" "}
              <span className="gold-text">Arjun Mehta</span>
            </h1>

            <p className="text-xl md:text-2xl font-serif italic text-muted-foreground mb-6">
              "Delivering Justice with Integrity and Expertise"
            </p>

            <p className="text-muted-foreground leading-relaxed max-w-lg mb-8">
              With over 18 years of distinguished legal practice, I provide strategic counsel
              and aggressive representation across criminal, corporate, and civil matters.
              Your rights deserve nothing less than excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="gold-gradient text-primary-foreground px-8 py-3.5 rounded-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Book Consultation
                <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="border border-primary/30 text-primary px-8 py-3.5 rounded-sm font-semibold inline-flex items-center justify-center hover:bg-primary/10 transition-colors"
              >
                View Services
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              {[
                { value: "18+", label: "Years Experience" },
                { value: "2,500+", label: "Cases Won" },
                { value: "98%", label: "Success Rate" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl md:text-3xl font-bold gold-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[hsl(var(--gold)/0.2)] to-transparent rounded-sm blur-2xl" />
              <img
                src={lawyerPortrait}
                alt="Advocate Arjun Mehta"
                className="relative rounded-sm w-full max-w-md mx-auto object-cover shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
