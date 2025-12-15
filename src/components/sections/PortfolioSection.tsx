import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const projects = [
  {
    id: 1,
    title: "FinTech Dashboard",
    category: "Web Application",
    description:
      "A comprehensive financial analytics platform for real-time trading insights and portfolio management.",
    tags: ["React", "Node.js", "PostgreSQL"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "HealthCare Mobile App",
    category: "Mobile Application",
    description:
      "Patient management and telemedicine app connecting patients with healthcare providers seamlessly.",
    tags: ["React Native", "Firebase", "AI"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    category: "E-Commerce",
    description:
      "Scalable multi-vendor marketplace with advanced inventory management and analytics.",
    tags: ["Next.js", "Stripe", "AWS"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    title: "AI Content Generator",
    category: "AI/ML Solution",
    description:
      "Intelligent content creation platform leveraging GPT models for marketing automation.",
    tags: ["Python", "TensorFlow", "OpenAI"],
    color: "from-orange-500 to-red-500",
  },
  {
    id: 5,
    title: "Logistics Management",
    category: "Enterprise Solution",
    description:
      "End-to-end supply chain management system with real-time tracking and optimization.",
    tags: ["Vue.js", "GraphQL", "Docker"],
    color: "from-indigo-500 to-purple-500",
  },
];

const categories = ["All", "Web Application", "Mobile Application", "E-Commerce", "AI/ML Solution", "Enterprise Solution"];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Portfolio
          </span>
          <h2 className="text-foreground mb-6">
            Featured <span className="text-primary">Case Studies</span>
          </h2>
          <p className="text-foreground-secondary text-lg">
            Explore our latest projects and see how we've helped businesses
            transform their digital presence.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground-secondary hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Slider */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <SwiperSlide key={project.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="card-base card-hover h-full group cursor-pointer"
                  >
                    {/* Project Preview */}
                    <div
                      className={`h-40 rounded-lg mb-4 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <ExternalLink className="h-8 w-8 text-primary-foreground" />
                      </div>
                      <span className="text-primary-foreground/20 text-6xl font-bold">
                        {project.id.toString().padStart(2, "0")}
                      </span>
                    </div>

                    {/* Category Badge */}
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-3">
                      {project.category}
                    </span>

                    {/* Content */}
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-foreground-secondary text-sm mb-4">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded text-xs bg-secondary text-foreground-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </AnimatePresence>
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="swiper-button-prev-custom rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="swiper-button-next-custom rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
