"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export const Footer = () => {
  return (
    <footer className="bg-primary dark:bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-primary font-bold text-xl uppercase">M</span>
              </div>
              <span className="text-2xl font-display font-extrabold tracking-tight">Manifold Bio</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8">
              Redefining drug discovery by bringing the complexity of the whole organism into the design loop.
            </p>
            <div className="flex space-x-4">
              <a className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-primary transition-all" href="#">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-primary transition-all" href="#">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Navigation</h5>
            <ul className="space-y-4 text-slate-400">
              <li><Link className="hover:text-accent transition-colors" href="#platform">Platform</Link></li>
              <li><Link className="hover:text-accent transition-colors" href="#opportunity">Opportunity</Link></li>
              <li><Link className="hover:text-accent transition-colors" href="#pipeline">Pipeline</Link></li>
              <li><Link className="hover:text-accent transition-colors" href="#team">Team</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Contact</h5>
            <ul className="space-y-4 text-slate-400">
              <li>info@manifold.bio</li>
              <li>610 Main St, 4th Floor<br />Cambridge, MA 02139</li>
              <li><a className="text-accent hover:underline font-bold uppercase" href="#">Careers</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2024 Manifold Bio. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a className="hover:text-white" href="#">Privacy Policy</a>
            <a className="hover:text-white" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
