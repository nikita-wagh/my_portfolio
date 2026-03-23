import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
];

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <a href="#hero" className="text-2xl font-bold gradient-text mb-6 inline-block">
            &lt;Dev /&gt;
          </a>
          <div className="flex justify-center gap-6 mb-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-primary transition-all duration-300"
              >
                <s.icon size={20} />
              </a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} John Doe. Built with ❤️ and lots of ☕
          </p>
        </div>
      </footer>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full flex items-center justify-center text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 z-50 animate-fade-up"
          style={{ background: "var(--gradient-primary)" }}
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
};

export default Footer;
