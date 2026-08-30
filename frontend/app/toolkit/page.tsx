"use client";

import React from "react";
import { Sparkles, FileSignature, ShieldCheck, LineChart, ChevronRight } from "lucide-react";

export default function ToolkitPage() {
  return (
    <div className="flex h-screen w-full bg-[#F2F2F2] overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">AI Teacher's Toolkit</h1>
          </div>
          <p className="text-gray-500 text-lg ml-15 pl-14">Your intelligent assistant for grading, insights, and lesson planning.</p>
        </div>

        {/* Toolkit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col h-72">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -z-0 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 z-10 shadow-sm">
              <FileSignature className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 z-10">Rubric Generator</h3>
            <p className="text-gray-500 text-sm leading-relaxed z-10 flex-1">
              Instantly generate detailed grading rubrics tailored to any subject, topic, and difficulty level using AI.
            </p>
            <div className="mt-auto flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform z-10">
              Launch Tool <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col h-72">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-[100px] -z-0 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 z-10 shadow-sm">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 z-10">Plagiarism & AI Check</h3>
            <p className="text-gray-500 text-sm leading-relaxed z-10 flex-1">
              Scan student submissions against billions of sources to detect plagiarism and AI-generated content.
            </p>
            <div className="mt-auto flex items-center text-purple-600 font-semibold text-sm group-hover:translate-x-2 transition-transform z-10">
              Launch Tool <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col h-72">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[100px] -z-0 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 z-10 shadow-sm">
              <LineChart className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 z-10">Performance Insights</h3>
            <p className="text-gray-500 text-sm leading-relaxed z-10 flex-1">
              Visualize class-wide performance analytics, identify struggling students, and find knowledge gaps.
            </p>
            <div className="mt-auto flex items-center text-green-600 font-semibold text-sm group-hover:translate-x-2 transition-transform z-10">
              Launch Tool <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </div>

        {/* Additional Banner area */}
        <div className="mt-10 bg-gray-900 rounded-3xl p-10 relative overflow-hidden text-white flex items-center shadow-xl">
          <div className="absolute right-0 top-0 w-[500px] h-full bg-gradient-to-l from-orange-500/20 to-transparent pointer-events-none"></div>
          <div className="z-10 flex-1">
            <h3 className="text-3xl font-bold mb-3 tracking-tight">Automate your workflow</h3>
            <p className="text-gray-400 max-w-xl mb-8 text-base leading-relaxed">
              VedaAI's advanced tools are designed to save you hours of administrative work, so you can focus on what matters most—teaching.
            </p>
            <button className="bg-white text-gray-900 font-bold px-8 py-3.5 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-md">
              Explore Documentation
            </button>
          </div>
          <div className="hidden lg:flex w-64 h-64 bg-orange-500/30 rounded-full blur-3xl absolute right-10 top-1/2 -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
}
