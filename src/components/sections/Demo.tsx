"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send, Bot, User, Check, Copy, RotateCcw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const demoConversation = [
  {
    role: "user",
    content: "Create a React hook for managing form state with validation",
    avatar: "U",
  },
  {
    role: "ai",
    content: "I'll create a comprehensive form hook with validation support. Let me analyze your project structure first...",
    isTyping: true,
    code: `import { useState, useCallback } from 'react';

interface ValidationRule<T> {
  validator: (value: T) => boolean;
  message: string;
}

interface FieldConfig<T> {
  initialValue: T;
  rules?: ValidationRule<T>[];
}

export function useForm<T extends Record<string, any>>(
  config: { [K in keyof T]: FieldConfig<T[K]> }
) {
  const [values, setValues] = useState<T>(
    Object.keys(config).reduce((acc, key) => ({
      ...acc,
      [key]: config[key].initialValue
    }), {} as T)
  );

  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const validate = useCallback((fieldName: keyof T, value: any): string | null => {
    const fieldConfig = config[fieldName];
    if (!fieldConfig.rules) return null;

    for (const rule of fieldConfig.rules) {
      if (!rule.validator(value)) {
        return rule.message;
      }
    }
    return null;
  }, [config]);

  const setValue = useCallback(<K extends keyof T>(
    fieldName: K,
    value: T[K]
  ) => {
    setValues(prev => ({ ...prev, [fieldName]: value }));
    
    if (touched[fieldName]) {
      const error = validate(fieldName, value);
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    }
  }, [touched, validate]);

  const handleSubmit = useCallback((
    onSubmit: (values: T) => void | Promise<void>
  ) => {
    // Validate all fields
    const newErrors: Partial<Record<keyof T, string>> = {};
    let isValid = true;

    for (const key of Object.keys(config) as Array<keyof T>) {
      const error = validate(key, values[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    }

    setErrors(newErrors);
    setTouched(
      Object.keys(config).reduce((acc, key) => ({
        ...acc,
        [key]: true
      }), {})
    );

    if (isValid) {
      onSubmit(values);
    }
  }, [config, values, validate]);

  return {
    values,
    errors,
    touched,
    setValue,
    handleSubmit,
    isValid: Object.keys(errors).length === 0
  };
}`,
  },
];

export default function Demo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [typingIndex, setTypingIndex] = useState(0);
  const [showCode, setShowCode] = useState(false);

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

      gsap.fromTo(
        demoRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: demoRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Typing animation effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (typingIndex < demoConversation[1].content.length) {
        setTypingIndex((prev) => prev + 1);
      } else {
        setTimeout(() => setShowCode(true), 500);
      }
    }, 30);

    return () => clearTimeout(timer);
  }, [typingIndex]);

  const handleCopy = () => {
    navigator.clipboard.writeText(demoConversation[1].code || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTypingIndex(0);
    setShowCode(false);
  };

  return (
    <section
      ref={sectionRef}
      id="demo"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-emerald-400 mb-6">
            Live Demo
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            See KimiCode in{" "}
            <span className="gradient-text">action</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Watch as KimiCode understands your requirements and generates 
            production-ready code in real-time.
          </p>
        </div>

        {/* Demo Interface */}
        <div
          ref={demoRef}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 rounded-2xl blur opacity-20" />
          
          <div className="relative glass-card rounded-2xl overflow-hidden border border-zinc-800">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/30">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-zinc-500">KimiCode Agent</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
                  title="Replay demo"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="h-[400px] overflow-y-auto p-6 space-y-6 bg-[#0d0d12]">
              {demoConversation.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-4 ${
                    message.role === "user" ? "flex-row" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      message.role === "user"
                        ? "bg-zinc-800"
                        : "bg-gradient-to-br from-indigo-600 to-violet-600"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="w-5 h-5 text-zinc-400" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-zinc-300">
                        {message.role === "user" ? "You" : "KimiCode"}
                      </span>
                      {message.role === "ai" && (
                        <span className="text-xs text-cyan-400">● Thinking</span>
                      )}
                    </div>
                    <div className="text-zinc-300 leading-relaxed">
                      {index === 1 ? (
                        <>
                          {message.content.slice(0, typingIndex)}
                          {typingIndex < message.content.length && (
                            <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-1 animate-pulse" />
                          )}
                        </>
                      ) : (
                        message.content
                      )}
                    </div>

                    {/* Code Block */}
                    {index === 1 && showCode && (
                      <div className="mt-4 rounded-xl overflow-hidden border border-zinc-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
                          <span className="text-xs text-zinc-500">useForm.ts</span>
                          <button
                            onClick={handleCopy}
                            className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3 h-3" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <div className="p-4 overflow-x-auto bg-[#0d0d12]">
                          <pre className="text-xs sm:text-sm font-mono leading-relaxed">
                            <code className="text-zinc-300">
                              {message.code?.split("\n").map((line, i) => (
                                <div key={i} className="table-row">
                                  <span className="table-cell text-zinc-600 select-none pr-4 text-right">
                                    {i + 1}
                                  </span>
                                  <span className="table-cell">
                                    {line.split(/(\b(?:import|export|function|const|let|var|return|if|else|for|of|in|from|interface|type|boolean|void|Promise|any|partial|Record|Array|useState|useCallback)\b)/).map((part, j) => {
                                      const keywords = ["import", "export", "function", "const", "let", "var", "return", "if", "else", "for", "of", "in", "from", "interface", "type"];
                                      const types = ["boolean", "void", "Promise", "any", "Partial", "Record", "Array", "string", "number"];
                                      const hooks = ["useState", "useCallback"];
                                      
                                      if (keywords.includes(part)) {
                                        return <span key={j} className="text-violet-400">{part}</span>;
                                      }
                                      if (types.includes(part)) {
                                        return <span key={j} className="text-cyan-400">{part}</span>;
                                      }
                                      if (hooks.includes(part)) {
                                        return <span key={j} className="text-yellow-400">{part}</span>;
                                      }
                                      return part;
                                    })}
                                  </span>
                                </div>
                              ))}
                            </code>
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <input
                  type="text"
                  placeholder="Ask KimiCode to build something..."
                  className="flex-1 bg-transparent text-zinc-300 placeholder-zinc-500 outline-none text-sm"
                  disabled
                />
                <button className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
