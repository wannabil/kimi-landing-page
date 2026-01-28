"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Brain,
  Code,
  GitBranch,
  MessageSquare,
  Shield,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Brain,
    title: "Deep Code Understanding",
    description:
      "KimiCode analyzes your entire codebase, dependencies, and patterns to write code that fits perfectly with your architecture.",
    color: "from-violet-500 to-purple-600",
    iconColor: "text-violet-400",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Coding",
    description:
      "Describe what you want in plain English. KimiCode translates your intent into clean, documented, production-ready code.",
    color: "from-cyan-500 to-blue-600",
    iconColor: "text-cyan-400",
  },
  {
    icon: GitBranch,
    title: "Smart Context Awareness",
    description:
      "Maintains context across files and conversations. KimiCode remembers your patterns, conventions, and previous decisions.",
    color: "from-emerald-500 to-teal-600",
    iconColor: "text-emerald-400",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Generate entire features in seconds, not hours. KimiCode's optimized inference delivers results at the speed of thought.",
    color: "from-amber-500 to-orange-600",
    iconColor: "text-amber-400",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description:
      "Your code never leaves your environment. Local processing options and enterprise-grade security for peace of mind.",
    color: "from-rose-500 to-pink-600",
    iconColor: "text-rose-400",
  },
  {
    icon: Code,
    title: "Multi-Language Support",
    description:
      "TypeScript, Python, Go, Rust, and more. KimiCode speaks your language, with deep knowledge of frameworks and libraries.",
    color: "from-indigo-500 to-blue-600",
    iconColor: "text-indigo-400",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards stagger animation
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToCardsRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-cyan-400 mb-6">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Everything you need to{" "}
            <span className="gradient-text">code at lightspeed</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Powerful features designed for modern developers who want to focus on 
            solving problems, not writing boilerplate.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                ref={addToCardsRef}
                className="group relative glass-card rounded-2xl p-8 card-lift overflow-hidden"
              >
                {/* Hover gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="w-full h-full rounded-xl bg-[#12121a] flex items-center justify-center">
                    <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-tr-2xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
