import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "TechCorp Inc.",
    period: "Jun 2025 – Present",
    description: "Building scalable web applications using React and Node.js. Implemented CI/CD pipelines and improved API response times by 40%.",
  },
  {
    role: "Frontend Developer",
    company: "StartupXYZ",
    period: "Jan 2025 – May 2025",
    description: "Developed responsive UI components, integrated REST APIs, and collaborated with designers to implement pixel-perfect interfaces.",
  },
  {
    role: "Open Source Contributor",
    company: "Various Projects",
    period: "2024 – Present",
    description: "Active contributor to multiple open-source projects. Fixed bugs, added features, and reviewed pull requests.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          My <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border md:left-1/2" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="relative pl-16 md:pl-0 mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-1 w-5 h-5 rounded-full border-2 border-primary bg-background z-10 md:left-[calc(50%-10px)]" />

              <div className={`md:w-[45%] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                <div className="glass-card rounded-xl p-6 hover:glow-primary transition-shadow duration-300">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Briefcase size={16} />
                    <span className="text-xs font-mono">{exp.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                  <p className="text-sm text-primary mb-3">{exp.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
