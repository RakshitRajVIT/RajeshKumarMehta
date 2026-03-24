import { Scale } from "lucide-react";

const Footer = () => (
  <footer className="bg-background border-t border-border py-12 px-4">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Scale className="text-primary" size={20} />
            <span className="font-serif text-lg font-bold">
              <span className="gold-text">AM</span> Law
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Delivering justice with integrity, expertise, and an unwavering commitment
            to our clients' rights and interests.
          </p>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-foreground mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["About", "Services", "Experience", "Testimonials", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-foreground mb-4">Connect</h4>
          <div className="space-y-2">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
              LinkedIn
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
              Twitter / X
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Advocate Arjun Mehta. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground text-center md:text-right max-w-lg">
          Disclaimer: The information on this website is for general informational purposes only
          and does not constitute legal advice. No attorney-client relationship is established
          by use of this website.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
