import { motion } from "framer-motion";

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "Flutter", category: "Mobile" },
  { name: "React Native", category: "Mobile" },
  { name: "GraphQL", category: "API" },
];

export function TechStackSection() {
  return (
    <section className="section-padding bg-background-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Technology Stack
          </span>
          <h2 className="text-foreground mb-6">
            Powered by <span className="text-primary">Modern Technologies</span>
          </h2>
          <p className="text-foreground-secondary text-lg">
            We leverage the latest and most reliable technologies to build
            robust, scalable, and future-proof solutions.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="group"
            >
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300">
                {/* Tech Icon Placeholder - using first letter */}
                <div className="w-12 h-12 rounded-lg bg-foreground/5 flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                  <span className="text-xl font-bold text-foreground-muted group-hover:text-primary transition-colors">
                    {tech.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm font-medium text-foreground text-center">
                  {tech.name}
                </span>
                <span className="text-xs text-foreground-muted mt-1">
                  {tech.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
