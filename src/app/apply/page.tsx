"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { User, Mail, Link as LinkIcon, Briefcase, UploadCloud, Edit3, Send } from "lucide-react";

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-background-light dark:bg-background-dark font-display dna-bg">
      <Navbar />

      <div className="flex-1 flex justify-center py-32 px-4">
        <div className="max-w-[800px] w-full bg-white dark:bg-slate-900 shadow-xl rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {/* Hero Header */}
          <div className="relative h-48 bg-primary overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <img
                alt="Laboratory background"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhfzjoDHdtOTsRUEuCS7pjk_uEna3QYXsoL30Fwg-TS73FPtasBVBq-3TYhPiaYEgFMOJh_m5XJ1sQBY-pVhkfyWmxOrLO0boMIqr7k-XZ1rMZ7xuB5N6MBeichBrRrsP5v2BAyL_Pm9b59PNcUxtdOyK5cHfBSgHfXPVY1SajzpaoHPebNrMYOIxu9xgoYf2faFatLlAmSst4jx8uxfdJY3QvcJG5Fm98gANY7n4TkZgrsrMDzgNIUqz66h2wFzl6fhhKKzQIsbik"
              />
            </div>
            <div className="relative z-10 p-8 flex flex-col justify-end h-full bg-gradient-to-t from-primary to-transparent">
              <h1 className="text-white text-3xl font-bold tracking-tight">Join Our Mission</h1>
              <p className="text-blue-100 text-sm mt-2 font-sans">Help us shape the future of biotechnology and improve global health outcomes.</p>
            </div>
          </div>

          <form className="p-8 space-y-8" onSubmit={(e) => e.preventDefault()}>
            {/* Personal Info */}
            <section>
              <div className="flex items-center gap-2 mb-6 text-primary">
                <User className="w-6 h-6" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Personal Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" placeholder="John Doe" icon={<User className="w-4 h-4" />} />
                <Input label="Email Address" type="email" placeholder="john@example.com" icon={<Mail className="w-4 h-4" />} />
                <div className="md:col-span-2">
                  <Input label="LinkedIn Profile URL" type="url" placeholder="linkedin.com/in/username" icon={<LinkIcon className="w-4 h-4" />} />
                </div>
              </div>
            </section>

            {/* Role Interest */}
            <section>
              <div className="flex items-center gap-2 mb-6 text-primary">
                <Briefcase className="w-6 h-6" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Role Interest</h2>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Department</span>
                <select className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 focus:ring-primary p-3 outline-none">
                  <option disabled selected value="">Select a department</option>
                  <option value="rd">Research & Development</option>
                  <option value="clinical">Clinical Trials</option>
                  <option value="ops">Operations & Logistics</option>
                  <option value="bioinfo">Bioinformatics</option>
                </select>
              </div>
            </section>

            {/* Resume Upload */}
            <section>
              <div className="flex items-center gap-2 mb-6 text-primary">
                <UploadCloud className="w-6 h-6" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Resume/CV</h2>
              </div>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer bg-slate-50 dark:bg-slate-800/50">
                <UploadCloud className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOCX up to 10MB</p>
              </div>
            </section>

            {/* Why Biotech */}
            <section>
              <div className="flex items-center gap-2 mb-6 text-primary">
                <Edit3 className="w-6 h-6" />
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Why Biotech?</h2>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tell us about your passion for the field</span>
                <textarea
                  className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 focus:ring-primary p-3 resize-none h-32 outline-none font-sans"
                  placeholder="I am driven by..."
                ></textarea>
              </div>
            </section>

            {/* Footer */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500 max-w-xs font-sans">
                By clicking submit, you agree to our recruitment terms and privacy policy regarding your personal data.
              </p>
              <button className="w-full md:w-auto min-w-[200px] bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/30 flex items-center justify-center gap-2">
                <span>Submit Application</span>
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
}

function Input({ label, icon, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{label}</span>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </div>
        <input
          className="w-full pl-10 rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 focus:ring-primary p-3 outline-none"
          {...props}
        />
      </div>
    </div>
  );
}
