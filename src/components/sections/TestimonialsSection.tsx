import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content:
      "Sammunat transformed our vision into a reality. Their team's expertise and dedication exceeded our expectations. The platform they built helped us scale 10x in just one year.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO, FinanceFlow",
    content:
      "Working with Sammunat was a game-changer. They delivered a complex fintech solution on time and within budget. Their attention to security and compliance was impressive.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Product Manager, HealthPlus",
    content:
      "The mobile app they developed for us has received outstanding feedback from our users. Sammunat's team is responsive, creative, and truly understands user experience.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Kim",
    role: "Founder, RetailHub",
    content:
      "Our e-commerce platform handles thousands of transactions daily without a hitch. Sammunat's scalable architecture was exactly what we needed for our growing business.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Director of Operations, LogiTech",
    content:
      "The ERP system they implemented streamlined our entire supply chain. We've seen a 40% increase in efficiency since launch. Highly recommend their services!",
    rating: 5,
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Marketing Head, CreativeAI",
    content:
      "Sammunat's AI solution revolutionized our content strategy. The automation tools they built save us countless hours every week. Exceptional technical expertise!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-background-secondary overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="text-foreground mb-6">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-foreground-secondary text-lg">
            Don't just take our word for it. Here's what our clients have to say
            about their experience working with us.
          </p>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background-secondary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background-secondary to-transparent z-10" />

        {/* First Row - Left to Right */}
        <div className="flex gap-6 mb-6 animate-marquee hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard key={`row1-${index}`} testimonial={testimonial} />
          ))}
        </div>

        {/* Second Row - Right to Left */}
        <div className="flex gap-6 animate-marquee-reverse hover:[animation-play-state:paused]">
          {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map(
            (testimonial, index) => (
              <TestimonialCard key={`row2-${index}`} testimonial={testimonial} />
            )
          )}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <div className="flex-shrink-0 w-[350px] md:w-[400px]">
      <div className="card-base h-full relative">
        {/* Quote Icon */}
        <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />

        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
          ))}
        </div>

        {/* Content */}
        <p className="text-foreground-secondary mb-6 line-clamp-4">
          "{testimonial.content}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold">
              {testimonial.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          </div>
          <div>
            <div className="font-semibold text-foreground">{testimonial.name}</div>
            <div className="text-sm text-foreground-secondary">
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
