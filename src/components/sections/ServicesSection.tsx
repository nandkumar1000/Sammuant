import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Database,
  Sparkles,
  Video,
  Cloud,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Applications",
    description:
      "Custom web applications built with modern frameworks. Scalable, secure, and optimized for performance.",
    features: ["React/Next.js", "Progressive Web Apps", "E-commerce Solutions"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["iOS & Android", "React Native", "Flutter Development"],
  },
  {
    icon: Database,
    title: "CRM & ERP Systems",
    description:
      "Enterprise resource planning and customer relationship management solutions tailored to your business.",
    features: ["Custom CRM", "Workflow Automation", "Business Intelligence"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure and DevOps services for modern enterprises.",
    features: ["AWS/Azure/GCP", "Cloud Migration", "Serverless Architecture"],
  },
  {
    icon: Sparkles,
    title: "AI & ML Services",
    description:
      "Harness the power of artificial intelligence to automate and enhance your business processes.",
    features: ["Machine Learning", "NLP Solutions", "Predictive Analytics"],
  },
  {
    icon: Video,
    title: "Video & Digital Media",
    description:
      "Professional video editing, motion graphics, and digital content creation services.",
    features: ["Video Editing", "Motion Graphics", "Content Strategy"],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-foreground mb-6">
            Comprehensive Solutions for Your{" "}
            <span className="text-primary">Digital Needs</span>
          </h2>
          <p className="text-foreground-secondary text-lg">
            From concept to deployment, we offer end-to-end software development
            services that help businesses thrive in the digital age.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-base card-hover group cursor-pointer"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110">
                <service.icon className="h-7 w-7" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-foreground-secondary mb-4">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-foreground-secondary"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                Learn More
                <ArrowRight className="h-4 w-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
