"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Platform", href: "#platform" },
    { name: "Opportunity", href: "#opportunity" },
    { name: "Pipeline", href: "#pipeline" },
    { name: "Partnering", href: "#partnering" },
    { name: "Team", href: "#team" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800"
          : "bg-transparent"
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-300",
        isScrolled ? "h-16" : "h-20"
      )}>
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 bg-primary dark:bg-accent rounded-sm flex items-center justify-center transition-transform group-hover:scale-110">
            <span className="text-white dark:text-primary font-bold text-xl uppercase font-display">
              M
            </span>
          </div>
          <span className="text-xl font-display font-extrabold tracking-tight">
            Manifold Bio
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-primary dark:hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-primary dark:bg-accent text-white dark:text-primary px-6 py-2 rounded-full font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/20">
            Contact Us
          </button>
        </div>
      </div>
    </nav>
  );
};
