import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce app with real-time inventory, payment integration, and admin dashboard.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    gradient: "from-[hsl(190,90%,50%)] to-[hsl(210,80%,55%)]",
  },
  {
    title: "AI Chat Assistant",
    description: "An intelligent chatbot powered by OpenAI API with context-aware conversations and memory.",
    tags: ["Next.js", "Python", "OpenAI", "Redis"],
    gradient: "from-[hsl(280,80%,60%)] to-[hsl(320,70%,55%)]",
  },
  {
    title: "Task Management App",
    description: "A collaborative project management tool with real-time updates and team workflows.",
    tags: ["React", "TypeScript", "Supabase", "Tailwind"],
    gradient: "from-[hsl(140,60%,45%)] to-[hsl(190,90%,50%)]",
  },
  {
    title: "Social Media Dashboard",
    description: "Analytics dashboard aggregating data from multiple social platforms with beautiful charts.",
    tags: ["React", "D3.js", "Node.js", "MongoDB"],
    gradient: "from-[hsl(50,80%,50%)] to-[hsl(30,90%,55%)]",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="group glass-card rounded-2xl overflow-hidden hover:glow-primary transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`h-40 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity`} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
