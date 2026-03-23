import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Star, Trophy, Medal } from "lucide-react";

const achievements = [
  { icon: Trophy, title: "Hackathon Winner", description: "1st place at National Code Sprint 2025" },
  { icon: Star, title: "5-Star Coder", description: "HackerRank Gold Badge in Problem Solving" },
  { icon: Award, title: "Dean's List", description: "Academic excellence for 4 consecutive semesters" },
  { icon: Medal, title: "Open Source", description: "500+ contributions on GitHub in 2024" },
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          My <span className="gradient-text">Achievements</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center hover:glow-primary hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
