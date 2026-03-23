import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Coffee, Lightbulb } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-2xl overflow-hidden gradient-border glass-card flex items-center justify-center">
              <div className="text-8xl">👨‍💻</div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl glass-card flex items-center justify-center animate-float">
              <Code2 className="text-primary" size={32} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm a passionate Full Stack Developer with a love for creating beautiful, 
              functional web applications. With expertise in modern frameworks and a keen 
              eye for design, I turn complex problems into elegant solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              When I'm not coding, you'll find me exploring new technologies, contributing 
              to open-source projects, or sharing knowledge with the dev community.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Code2, label: "Projects", value: "25+" },
                { icon: Coffee, label: "Coffees", value: "1K+" },
                { icon: Lightbulb, label: "Ideas", value: "∞" },
              ].map((stat, i) => (
                <div key={i} className="glass-card rounded-xl p-4 text-center hover:glow-primary transition-shadow duration-300">
                  <stat.icon className="mx-auto text-primary mb-2" size={24} />
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
