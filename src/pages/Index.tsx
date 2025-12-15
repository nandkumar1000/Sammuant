/**
 * Sammunat LLC - Main Landing Page
 * 
 * This is the main entry point for the Sammunat website.
 * It includes all sections in order:
 * 1. Preloader - Initial loading animation
 * 2. Header - Sticky navigation with theme toggle
 * 3. Hero - Main headline and CTAs
 * 4. About - Company mission, vision, and values
 * 5. Services - Service offerings grid
 * 6. Process - 4-step development process
 * 7. WhyChooseUs - Key differentiators
 * 8. TechStack - Technology expertise
 * 9. Portfolio - Case studies slider
 * 10. Testimonials - Client reviews marquee
 * 11. Contact - Contact form with validation
 * 12. Footer - Links, newsletter, and social
 */

import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { HeroSection } from "@/components/sections/HeroSection";

// Lazy load sections for performance
const AboutSection = lazy(() =>
  import("@/components/sections/AboutSection").then((m) => ({ default: m.AboutSection }))
);
const ServicesSection = lazy(() =>
  import("@/components/sections/ServicesSection").then((m) => ({ default: m.ServicesSection }))
);
const ProcessSection = lazy(() =>
  import("@/components/sections/ProcessSection").then((m) => ({ default: m.ProcessSection }))
);
const WhyChooseUsSection = lazy(() =>
  import("@/components/sections/WhyChooseUsSection").then((m) => ({ default: m.WhyChooseUsSection }))
);
const TechStackSection = lazy(() =>
  import("@/components/sections/TechStackSection").then((m) => ({ default: m.TechStackSection }))
);
const PortfolioSection = lazy(() =>
  import("@/components/sections/PortfolioSection").then((m) => ({ default: m.PortfolioSection }))
);
const TestimonialsSection = lazy(() =>
  import("@/components/sections/TestimonialsSection").then((m) => ({ default: m.TestimonialsSection }))
);
const ContactSection = lazy(() =>
  import("@/components/sections/ContactSection").then((m) => ({ default: m.ContactSection }))
);

// Loading fallback component
const SectionLoader = () => (
  <div className="min-h-[400px] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
  </div>
);

const Index = () => {
  return (
    <>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Sammunat LLC | Enterprise Software Solutions & Digital Transformation</title>
        <meta
          name="description"
          content="Sammunat LLC delivers enterprise-grade software solutions including web apps, mobile apps, CRM/ERP systems, AI services, and cloud solutions. Transform your business with our innovative technology."
        />
        <meta
          name="keywords"
          content="software development, web applications, mobile apps, CRM, ERP, AI, machine learning, cloud solutions, digital transformation, enterprise software"
        />
        <meta name="author" content="Sammunat LLC" />
        <meta property="og:title" content="Sammunat LLC | Enterprise Software Solutions" />
        <meta
          property="og:description"
          content="Transform your business with innovative software solutions. Web apps, mobile apps, AI services, and more."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sammunat.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sammunat LLC | Enterprise Software Solutions" />
        <meta
          name="twitter:description"
          content="Transform your business with innovative software solutions. Web apps, mobile apps, AI services, and more."
        />
        <link rel="canonical" href="https://sammunat.com" />
      </Helmet>

      {/* Preloader Animation */}
      <Preloader />

      {/* Main Layout */}
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main>
          {/* Hero Section - Not lazy loaded for immediate visibility */}
          <HeroSection />

          {/* Lazy Loaded Sections */}
          <Suspense fallback={<SectionLoader />}>
            <AboutSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <ServicesSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <ProcessSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <WhyChooseUsSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <TechStackSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <PortfolioSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <TestimonialsSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <ContactSection />
          </Suspense>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Index;
