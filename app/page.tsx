"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Home,
  Ruler,
  Lamp,
  Sofa,
  Droplet,
  Instagram,
  Twitter,
  Linkedin,
  Sparkles,
  Users,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomelyFlowLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({
    hero: false,
    features: false,
    gallery: false,
    stats: false,
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    // Trigger animations on mount
    setTimeout(() => setIsVisible((prev) => ({ ...prev, hero: true })), 100);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.getAttribute("data-section");
            if (section) {
              setIsVisible((prev) => ({ ...prev, [section]: true }));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll("[data-section]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Modern Luxury Living",
      style: "Contemporary",
      image:
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
    },
    {
      title: "Scandinavian Apartment",
      style: "Minimalist",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    },
    {
      title: "Contemporary Kitchen",
      style: "Modern",
      image:
        "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?w=800&q=80",
    },
    {
      title: "Elegant Bedroom Suite",
      style: "Classic",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    },
  ];

  const features = [
    {
      icon: Home,
      title: "Interior Design",
      desc: "Complete room transformations",
    },
    {
      icon: Ruler,
      title: "Space Planning",
      desc: "Optimize every square foot",
    },
    { icon: Lamp, title: "Lighting Design", desc: "Perfect ambiance creation" },
    { icon: Sofa, title: "Furniture & Styling", desc: "Curated selections" },
    {
      icon: Droplet,
      title: "Color & Materials",
      desc: "Expert palette guidance",
    },
  ];

  return (
    <div className="bg-[#0E0E0E] text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.08) 0%, transparent 50%)`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div
            className={`transition-all duration-1000 ${
              isVisible.hero
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
              <span className="text-[#D4AF37] text-sm font-medium flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                AI-Powered Interior Design
              </span>
            </div>

            <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight max-w-5xl mb-6">
              Design Your Dream Home with{" "}
              <span className="text-[#D4AF37] inline-block hover:scale-105 transition-transform duration-300">
                HomelyFlow.ai
              </span>
            </h1>

            <p className="text-gray-400 text-lg lg:text-xl max-w-2xl mb-10 leading-relaxed">
              HomelyFlow combines creativity with intelligent technology to
              simplify home design. Transform your space into something
              extraordinary.
            </p>

            <Button className="bg-[#D4AF37] text-black hover:bg-[#c19e34] text-lg px-8 py-6 rounded-full font-semibold group shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 transition-all duration-300">
              Let&apos;s Explore Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Featured Card Overlay */}
          <div
            className={`mt-16 lg:mt-24 transition-all duration-1000 delay-300 ${
              isVisible.hero
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <Card className="bg-zinc-900/50 backdrop-blur-xl border-zinc-800 p-6 max-w-sm hover:bg-zinc-900/70 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/10">
              <div className="h-40 bg-gradient-to-br from-zinc-700 to-zinc-800 rounded-lg mb-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80"
                  alt="Featured 3D Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Top 3D Interior Style
              </h3>
              <p className="text-gray-400 text-sm">
                Featured design of the month
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section data-section="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className={`transition-all duration-1000 ${
                isVisible.features
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              }`}
            >
              <h2 className="text-5xl lg:text-6xl font-bold mb-6">
                All Your Ideas,{" "}
                <span className="text-[#D4AF37]">One Platform</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                Visualize your rooms in stunning detail. Create personalized
                spaces with ease and confidence. Let AI guide your design
                journey.
              </p>

              <div className="space-y-6">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-4 p-4 rounded-lg hover:bg-zinc-900/50 transition-all duration-300 group cursor-pointer ${
                        isVisible.features
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-10"
                      }`}
                      style={{ transitionDelay: `${idx * 100}ms` }}
                    >
                      <div className="p-3 bg-[#D4AF37]/10 rounded-lg group-hover:bg-[#D4AF37]/20 transition-colors">
                        <Icon className="h-6 w-6 text-[#D4AF37]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-gray-400">{feature.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className={`grid grid-cols-2 gap-4 transition-all duration-1000 delay-300 ${
                isVisible.features
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
            >
              {[
                "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80",
                "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&q=80",
                "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?w=400&q=80",
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80",
              ].map((img, i) => (
                <div
                  key={i}
                  className="h-64 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg hover:scale-105 transition-transform duration-300 overflow-hidden group relative"
                >
                  <img
                    src={img}
                    alt={`Interior design ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/20 transition-colors duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section data-section="gallery" className="py-32 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible.gallery
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-5xl lg:text-6xl font-bold mb-4">
              Instant Interior <span className="text-[#D4AF37]">Magic</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore our portfolio of stunning transformations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, idx) => (
              <Card
                key={idx}
                className={`bg-zinc-900/50 backdrop-blur-sm border-zinc-800 overflow-hidden group cursor-pointer hover:border-[#D4AF37]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/10 ${
                  isVisible.gallery
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="h-64 bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <span className="text-white font-semibold flex items-center gap-2">
                      View Project <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{project.style}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section data-section="stats" className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Home, value: "200+", label: "Projects Completed" },
              { icon: Award, value: "98%", label: "Client Satisfaction" },
              { icon: Users, value: "50+", label: "3D Designers" },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className={`text-center group transition-all duration-1000 ${
                    isVisible.stats
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="inline-flex items-center justify-center mb-6 p-4 bg-[#D4AF37]/10 rounded-full group-hover:bg-[#D4AF37]/20 transition-colors">
                    <Icon className="h-8 w-8 text-[#D4AF37]" />
                  </div>
                  <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-lg">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">
                Creative Spaces,{" "}
                <span className="text-[#D4AF37]">Powered by Moye</span>
              </h3>
              <p className="text-gray-400 text-sm">
                © 2025 HomelyFlow.ai — All Rights Reserved
              </p>
            </div>

            <div className="flex gap-6">
              {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-3 bg-zinc-900 rounded-full hover:bg-[#D4AF37] hover:text-black transition-all duration-300 hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-wrap justify-center gap-8 text-gray-400 text-sm">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Home
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Features
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Pricing
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
