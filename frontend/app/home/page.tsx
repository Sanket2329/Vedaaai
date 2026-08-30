import React from "react";
import { LayoutGrid, MonitorPlay, FileText, ClipboardList, Clock } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex-1 overflow-y-auto p-8 w-full h-[calc(100vh-64px)] custom-scrollbar">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-4">Welcome back to VedaAI</h1>
            <p className="text-gray-300 max-w-lg leading-relaxed mb-8">
              Your AI-powered teaching assistant. Automate grading, track student progress, and organize your classroom all in one place.
            </p>
            <Link href="/exams" className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-full transition-colors inline-flex items-center gap-2">
              <ClipboardList className="w-5 h-5" />
              Start Grading
            </Link>
          </div>
          {/* Decorative background element */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 skew-x-12 transform origin-bottom-right"></div>
        </div>

        {/* Facilities Grid */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <Link href="/classroom" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-orange-300 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MonitorPlay className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">My Classroom</h3>
              <p className="text-sm text-gray-500 line-clamp-2">Manage your students, subjects, and view attendance records.</p>
            </Link>

            <Link href="/assignments" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-orange-300 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Assignments</h3>
              <p className="text-sm text-gray-500 line-clamp-2">Track homework, upcoming projects, and overall student scores.</p>
            </Link>

            <Link href="/exams" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-orange-300 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ClipboardList className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Exams</h3>
              <p className="text-sm text-gray-500 line-clamp-2">AI-powered assessment extraction and automated grading tools.</p>
            </Link>

            <Link href="/library" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-orange-300 hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">My Library</h3>
              <p className="text-sm text-gray-500 line-clamp-2">Your personal repository of past questions and answer keys.</p>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}
