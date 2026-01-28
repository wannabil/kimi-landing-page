"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "How is KimiCode different from GitHub Copilot or ChatGPT?",
    answer:
      "KimiCode goes beyond simple code completion. It deeply understands your entire codebase, maintains context across files, and can implement complete features from high-level descriptions. Unlike Copilot which suggests the next few lines, KimiCode can architect and implement entire components, APIs, or features while following your existing patterns and conventions.",
  },
  {
    question: "Is my code safe and private?",
    answer:
      "Absolutely. We take security seriously. With our Pro and Enterprise plans, your code is never stored on our servers. We offer local processing options where all AI inference happens on your machine. For Enterprise customers, we provide self-hosted solutions that run entirely within your infrastructure, ensuring complete data privacy.",
  },
  {
    question: "Which programming languages does KimiCode support?",
    answer:
      "KimiCode supports all major programming languages including TypeScript, JavaScript, Python, Go, Rust, Java, C++, Ruby, PHP, and more. It also has deep knowledge of popular frameworks like React, Vue, Angular, Django, Rails, and various backend technologies. The AI adapts to your specific tech stack automatically.",
  },
  {
    question: "Can I use KimiCode with my existing IDE?",
    answer:
      "Yes! KimiCode integrates seamlessly with VS Code, JetBrains IDEs (IntelliJ, PyCharm, WebStorm), Vim, Neovim, and Emacs. We also provide a CLI tool for use in any terminal environment. Setup takes less than 2 minutes.",
  },
  {
    question: "How does the free tier work?",
    answer:
      "The free tier gives you 100 code generations per month with our standard AI model. It's perfect for side projects, learning, and evaluating KimiCode. No credit card required to start. When you need more power, upgrading to Pro is instant.",
  },
  {
    question: "Can KimiCode work with large codebases?",
    answer:
      "Yes, KimiCode is designed for real-world projects. Our context engine can handle codebases with millions of lines of code, intelligently selecting the most relevant files and patterns to inform its suggestions. Enterprise customers get enhanced indexing for monorepos and large-scale applications.",
  },
  {
    question: "Does KimiCode write tests too?",
    answer:
      "Absolutely! KimiCode can generate comprehensive test suites including unit tests, integration tests, and end-to-end tests. It understands your testing framework (Jest, Vitest, PyTest, etc.) and generates tests that match your existing test patterns and coverage requirements.",
  },
  {
    question: "What happens if the generated code has bugs?",
    answer:
      "KimiCode strives for accuracy, but like any developer, it occasionally makes mistakes. Every code generation includes explanations and reasoning. If you encounter issues, you can ask KimiCode to debug and fix the code—often it will catch issues before you even notice them!",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      itemsRef.current.forEach((item, index) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: index * 0.05,
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToItemsRef = (el: HTMLDivElement | null) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-rose-400 mb-6">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Frequently asked{" "}
            <span className="gradient-text">questions</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Everything you need to know about KimiCode. Can&apos;t find the answer 
            you&apos;re looking for? Reach out to our support team.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={addToItemsRef}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-medium text-white pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-zinc-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-6 text-zinc-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-zinc-400 mb-4">Still have questions?</p>
          <button className="btn-primary px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
