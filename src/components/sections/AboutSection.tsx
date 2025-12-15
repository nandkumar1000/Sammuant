import { motion } from "framer-motion";
import { Target, Eye, Zap } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To empower businesses with cutting-edge software solutions that drive growth, efficiency, and digital excellence.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the leading technology partner for enterprises worldwide, setting new standards in software innovation.",
  },
  {
    icon: Zap,
    title: "Our Values",
    description:
      "Excellence, innovation, integrity, and client success guide everything we do. We believe in building lasting partnerships.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-background-secondary">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 className="text-foreground mb-6">
              Building the Future of{" "}
              <span className="text-primary">Digital Innovation</span>
            </h2>
            <p className="text-foreground-secondary text-lg mb-6">
              Sammunat LLC is a premier software development company dedicated to
              transforming businesses through innovative technology solutions. With
              over 8 years of industry experience, we've helped startups and
              enterprises alike achieve their digital goals.
            </p>
            <p className="text-foreground-secondary mb-8">
              Our team of expert developers, designers, and strategists work
              collaboratively to deliver scalable, secure, and user-centric
              applications that drive real business results. We don't just build
              software—we build partnerships.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: "99%", label: "Client Satisfaction" },
                { value: "40+", label: "Team Members" },
                { value: "15+", label: "Countries Served" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-foreground-secondary">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Feature Cards */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="card-base card-hover group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-foreground-secondary">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
