import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Code, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Discovery",
    description:
      "We start by understanding your business goals, challenges, and vision. Deep-dive consultations ensure we're aligned with your objectives.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Strategy & Design",
    description:
      "Our team crafts a comprehensive strategy and creates intuitive designs that prioritize user experience and business outcomes.",
  },
  {
    icon: Code,
    number: "03",
    title: "Development",
    description:
      "Using agile methodologies, we build your solution with clean, scalable code. Regular updates keep you informed every step of the way.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Launch & Support",
    description:
      "We ensure a smooth deployment and provide ongoing maintenance and support to keep your application running at peak performance.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="section-padding bg-background-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Process
          </span>
          <h2 className="text-foreground mb-6">
            How We Bring Your{" "}
            <span className="text-primary">Vision to Life</span>
          </h2>
          <p className="text-foreground-secondary text-lg">
            Our proven four-step process ensures transparent communication,
            efficient delivery, and exceptional results on every project.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0" />
          
          {/* Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Card */}
                <div className="card-base h-full bg-card text-center relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                  {/* Step Number */}
                  <div className="absolute top-4 right-4 text-5xl font-bold text-foreground/5 group-hover:text-primary/10 transition-colors">
                    {step.number}
                  </div>

                  {/* Icon Circle */}
                  <div className="relative z-10 mb-6 inline-flex">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <step.icon className="h-7 w-7" />
                    </div>
                    {/* Animated ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/30"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-foreground-secondary text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Timeline dot - Desktop */}
                <div className="hidden lg:block absolute -bottom-8 left-1/2 -translate-x-1/2">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-primary shadow-lg"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
