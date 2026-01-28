"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquare, Sparkles, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Describe Your Goal",
    description:
      "Tell KimiCode what you want to build in plain English. No need for technical jargon—just describe the feature, bug fix, or refactor you need.",
    example: "Add a user authentication system with JWT tokens and role-based access control",
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Analysis & Generation",
    description:
      "KimiCode scans your codebase, understands your patterns, and generates production-ready code that follows your conventions and best practices.",
    example: "Analyzing 247 files • Understanding patterns • Generating implementation",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Review & Ship",
    description:
      "Review the generated code with inline explanations, make adjustments if needed, and merge. KimiCode writes tests and documentation too.",
    example: "✓ All tests passing • ✓ Type checking complete • ✓ Ready to deploy",
    gradient: "from-cyan-500 to-blue-600",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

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

      // Progress line animation
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              end: "bottom 60%",
              scrub: 1,
            },
          }
        );
      }

      // Steps animation
      stepsRef.current.forEach((step, index) => {
        const isEven = index % 2 === 0;
        gsap.fromTo(
          step,
          { opacity: 0, x: isEven ? -60 : 60 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToStepsRef = (el: HTMLDivElement | null) => {
    if (el && !stepsRef.current.includes(el)) {
      stepsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-24">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-violet-400 mb-6">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            From idea to code in{" "}
            <span className="gradient-text">three steps</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            No complex setup. No steep learning curve. Just describe what you want 
            and let KimiCode handle the rest.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Progress Line - Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block">
            <div className="absolute inset-0 bg-zinc-800" />
            <div
              ref={lineRef}
              className="absolute inset-0 bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-500 origin-top"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          {/* Steps List */}
          <div className="space-y-20 lg:space-y-32">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  ref={addToStepsRef}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? "lg:text-right" : "lg:text-left"}`}>
                    <div className={`glass-card rounded-2xl p-8 ${isEven ? "lg:ml-auto" : "lg:mr-auto"} max-w-xl`}>
                      <span className={`text-6xl font-bold bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent opacity-30`}>
                        {step.number}
                      </span>
                      <h3 className="text-2xl font-bold text-white mt-4 mb-4">
                        {step.title}
                      </h3>
                      <p className="text-zinc-400 leading-relaxed mb-6">
                        {step.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800">
                        <span className="text-sm text-cyan-400 font-mono">
                          {step.example}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div className="relative flex-shrink-0 z-10">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} p-0.5`}>
                      <div className="w-full h-full rounded-2xl bg-[#0a0a0f] flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    {/* Glow effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} blur-xl opacity-50`} />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
