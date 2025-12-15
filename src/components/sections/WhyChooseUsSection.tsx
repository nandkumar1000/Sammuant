import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  Users,
  Award,
  Headphones,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade security protocols and compliance with industry standards.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "98% of projects delivered on schedule with transparent timelines.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "40+ certified developers and designers with diverse expertise.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "150+ successful projects across various industries and scales.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock technical support and maintenance services.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Solutions",
    description: "Architecture designed to grow with your business needs.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Feature Cards */}
          <div className="order-2 lg:order-1">
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-background-secondary border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-foreground-secondary text-xs">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="text-foreground mb-6">
              Your Trusted Partner for{" "}
              <span className="text-primary">Digital Excellence</span>
            </h2>
            <p className="text-foreground-secondary text-lg mb-8">
              We combine technical expertise with a deep understanding of business
              needs to deliver solutions that not only work but excel. Here's what
              sets us apart from the competition.
            </p>

            {/* Checklist */}
            <ul className="space-y-4">
              {[
                "Agile development methodology for faster iterations",
                "Transparent pricing with no hidden costs",
                "Dedicated project manager for every client",
                "Post-launch training and documentation",
                "Regular progress updates and demos",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground-secondary">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
