"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Play, Code2, Terminal, Zap, Cpu } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const floatingRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([titleRef.current, subtitleRef.current, ctaRef.current], {
        opacity: 0,
        y: 40,
      });
      gsap.set(codeRef.current, {
        opacity: 0,
        y: 60,
        scale: 0.95,
      });
      gsap.set(floatingRefs.current, {
        opacity: 0,
        scale: 0,
      });

      // Timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      })
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          codeRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .to(
          floatingRefs.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.8"
        );

      // Floating elements continuous animation
      floatingRefs.current.forEach((el, i) => {
        gsap.to(el, {
          y: "random(-15, 15)",
          x: "random(-10, 10)",
          rotation: "random(-5, 5)",
          duration: "random(3, 5)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const addToFloatingRefs = (el: HTMLDivElement | null) => {
    if (el && !floatingRefs.current.includes(el)) {
      floatingRefs.current.push(el);
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="aurora-bg" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[150px]" />

      {/* Floating Elements */}
      <div
        ref={addToFloatingRefs}
        className="absolute top-32 left-[10%] glass-card p-4 rounded-2xl hidden lg:block"
      >
        <Code2 className="w-6 h-6 text-indigo-400" />
      </div>
      <div
        ref={addToFloatingRefs}
        className="absolute top-48 right-[15%] glass-card p-4 rounded-2xl hidden lg:block"
      >
        <Terminal className="w-6 h-6 text-cyan-400" />
      </div>
      <div
        ref={addToFloatingRefs}
        className="absolute bottom-48 left-[8%] glass-card p-4 rounded-2xl hidden lg:block"
      >
        <Zap className="w-6 h-6 text-yellow-400" />
      </div>
      <div
        ref={addToFloatingRefs}
        className="absolute bottom-32 right-[12%] glass-card p-4 rounded-2xl hidden lg:block"
      >
        <Cpu className="w-6 h-6 text-violet-400" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="text-sm text-zinc-300">
              Now with GPT-4o powered code intelligence
            </span>
          </div>

          {/* Title */}
          <h1
            ref={titleRef}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="text-white">Code Smarter.</span>
            <br />
            <span className="gradient-text">Ship Faster.</span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Meet KimiCode, the AI coding agent that reads your codebase, understands your 
            intent, and writes production-ready code. Experience pair programming with an 
            AI that actually thinks like a senior developer.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="btn-primary group px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-lg flex items-center gap-2 w-full sm:w-auto justify-center">
              Start Building Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group px-8 py-4 rounded-xl glass-card text-white font-semibold text-lg flex items-center gap-2 hover:bg-white/5 transition-colors w-full sm:w-auto justify-center">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-[#0a0a0f] bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-xs font-medium text-white"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-zinc-500">
              Trusted by <span className="text-zinc-300 font-medium">10,000+</span> developers worldwide
            </p>
          </div>
        </div>

        {/* Code Preview */}
        <div
          ref={codeRef}
          className="relative max-w-4xl mx-auto"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 rounded-2xl blur opacity-20" />
          <div className="relative code-block border border-zinc-800">
            <div className="code-header">
              <div className="code-dot code-dot-red" />
              <div className="code-dot code-dot-yellow" />
              <div className="code-dot code-dot-green" />
              <span className="ml-4 text-sm text-zinc-500 font-mono">kimi-agent.ts</span>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="text-sm font-mono leading-relaxed">
                <code>
                  <span className="text-violet-400">import</span>
                  <span className="text-zinc-300">{" {"}</span>
                  <span className="text-cyan-400"> Agent</span>
                  <span className="text-zinc-300">{", "}</span>
                  <span className="text-cyan-400">CodeContext</span>
                  <span className="text-zinc-300">{"}"} </span>
                  <span className="text-violet-400">from</span>
                  <span className="text-green-400">&apos;kimi/code&apos;</span>
                  <span className="text-zinc-300">;</span>
                  {"\n"}
                  {"\n"}
                  <span className="text-violet-400">const</span>
                  <span className="text-yellow-400"> agent</span>
                  <span className="text-zinc-300"> = </span>
                  <span className="text-violet-400">new</span>
                  <span className="text-yellow-400"> Agent</span>
                  <span className="text-zinc-300">{"({"}</span>
                  {"\n"}
                  <span className="text-zinc-500">  {"//"} Understands your entire codebase</span>
                  {"\n"}
                  <span className="text-cyan-400">  context</span>
                  <span className="text-zinc-300">: </span>
                  <span className="text-yellow-400">CodeContext</span>
                  <span className="text-zinc-300">.</span>
                  <span className="text-cyan-400">deep</span>
                  <span className="text-zinc-300">{"("}</span>
                  <span className="text-green-400">&apos;./src&apos;</span>
                  <span className="text-zinc-300">{"),"}</span>
                  {"\n"}
                  <span className="text-zinc-500">  {"//"} Adapts to your coding style</span>
                  {"\n"}
                  <span className="text-cyan-400">  style</span>
                  <span className="text-zinc-300">: </span>
                  <span className="text-green-400">&apos;infer&apos;</span>
                  <span className="text-zinc-300">,</span>
                  {"\n"}
                  <span className="text-zinc-500">  {"//"} Production-ready by default</span>
                  {"\n"}
                  <span className="text-cyan-400">  quality</span>
                  <span className="text-zinc-300">: </span>
                  <span className="text-green-400">&apos;strict&apos;</span>
                  {"\n"}
                  <span className="text-zinc-300">{"});"}</span>
                  {"\n"}
                  {"\n"}
                  <span className="text-zinc-500">{"//"} Let KimiCode handle the complexity</span>
                  {"\n"}
                  <span className="text-violet-400">await</span>
                  <span className="text-zinc-300"> agent.</span>
                  <span className="text-yellow-400">implement</span>
                  <span className="text-zinc-300">{"("}</span>
                  <span className="text-green-400">&apos;Add user authentication&apos;</span>
                  <span className="text-zinc-300">{");"}</span>
                  <span className="typing-cursor" />
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
