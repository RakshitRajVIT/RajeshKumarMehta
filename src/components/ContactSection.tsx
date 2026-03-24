import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your enquiry. We will get back to you within 24 hours.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Contact</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">
            Get in <span className="gold-text">Touch</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-serif text-2xl font-bold mb-6">Book a Consultation</h3>
            <p className="text-muted-foreground mb-8">
              Schedule a confidential consultation to discuss your legal matter. Initial consultations
              are complimentary for cases involving criminal defence and civil litigation.
            </p>

            <div className="space-y-6 mb-8">
              {[
                { icon: MapPin, label: "Office Address", value: "Chamber No. 412, Lawyers Block\nSupreme Court of India, New Delhi – 110001" },
                { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { icon: Mail, label: "Email", value: "contact@arjunmehtalaw.com" },
                { icon: Clock, label: "Office Hours", value: "Mon – Sat: 9:00 AM – 7:00 PM\nSunday: By Appointment Only" },
              ].map((info) => (
                <div key={info.label} className="flex gap-4">
                  <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center shrink-0">
                    <info.icon className="text-primary-foreground" size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{info.label}</div>
                    <div className="text-sm text-muted-foreground whitespace-pre-line">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map embed */}
            <div className="rounded-sm overflow-hidden border border-border h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6743887679!2d77.2372!3d28.6227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2daa9eb4d0b%3A0x717971125923e5d!2sSupreme%20Court%20of%20India!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-sm p-8 space-y-5">
              <h3 className="font-serif text-xl font-bold mb-2">Appointment Request</h3>
              {[
                { name: "name" as const, label: "Full Name", type: "text", required: true },
                { name: "email" as const, label: "Email Address", type: "email", required: true },
                { name: "phone" as const, label: "Phone Number", type: "tel", required: true },
                { name: "subject" as const, label: "Subject / Case Type", type: "text", required: true },
              ].map((field) => (
                <div key={field.name}>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">{field.label}</label>
                  <input
                    type={field.type}
                    required={field.required}
                    value={formData[field.name]}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    className="w-full bg-background border border-border rounded-sm px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-background border border-border rounded-sm px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full gold-gradient text-primary-foreground py-3 rounded-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Send size={16} />
                Submit Request
              </button>
              <p className="text-xs text-muted-foreground text-center">
                All communications are protected by attorney-client privilege.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
