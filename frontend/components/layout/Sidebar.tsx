"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Sparkles, 
  LayoutGrid, 
  MonitorPlay, 
  FileText, 
  ClipboardList, 
  Clock, 
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils"; 

export function Sidebar() {
  const pathname = usePathname();
  const isResultsPage = pathname?.includes("/results");

  if (isResultsPage) {
    return (
      <aside className="w-16 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col items-center py-6 h-screen sticky top-0">
        <Link href="/" className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-8 hover:opacity-80 transition-opacity">
          V
        </Link>
        
        <div className="flex flex-col gap-6 items-center flex-1">
          <Link href="/toolkit" className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/30">
            <Sparkles className="w-5 h-5" />
          </Link>
          
          <nav className="flex flex-col gap-6 mt-4">
            <Link href="/home" className={cn("transition-colors", pathname === "/home" || pathname === "/" ? "text-gray-900" : "text-gray-400 hover:text-gray-900")}>
              <LayoutGrid className="w-6 h-6" />
            </Link>
            <Link href="/classroom" className={cn("transition-colors", pathname === "/classroom" ? "text-gray-900" : "text-gray-400 hover:text-gray-900")}>
              <MonitorPlay className="w-6 h-6" />
            </Link>
            <Link href="/assignments" className={cn("transition-colors", pathname === "/assignments" ? "text-gray-900" : "text-gray-400 hover:text-gray-900")}>
              <FileText className="w-6 h-6" />
            </Link>
            <Link href="/exams" className={cn("transition-colors", pathname?.includes("/exams") || pathname?.includes("/results") ? "text-gray-900" : "text-gray-400 hover:text-gray-900")}>
              <ClipboardList className="w-6 h-6" />
            </Link>
            <Link href="/library" className={cn("transition-colors", pathname === "/library" ? "text-gray-900" : "text-gray-400 hover:text-gray-900")}>
              <Clock className="w-6 h-6" />
            </Link>
          </nav>
        </div>

        <div className="mt-auto flex flex-col items-center gap-6 relative">
           <Link href="/settings" className={cn("transition-colors", pathname === "/settings" ? "text-gray-900" : "text-gray-400 hover:text-gray-900")}>
             <Settings className="w-6 h-6" />
           </Link>

           <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center overflow-hidden">
             <img src="https://ui-avatars.com/api/?name=DPS&background=random" alt="School Logo" className="w-full h-full object-cover" />
           </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-gray-900 rounded-md flex items-center justify-center text-white font-bold text-lg">
            V
          </div>
          <span className="font-bold text-xl text-gray-900">VedaAI</span>
        </Link>

        <Link href="/toolkit" className="w-full bg-gray-900 text-white rounded-full py-3 px-4 flex items-center justify-center gap-2 font-medium mb-8 hover:bg-gray-800 transition-colors">
          <Sparkles className="w-4 h-4 text-orange-400" />
          AI Teacher's Toolkit
        </Link>

        <nav className="flex flex-col gap-2">
          <Link href="/home" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium", pathname === "/home" || pathname === "/" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:bg-gray-50")}>
            <LayoutGrid className="w-5 h-5" />
            Home
          </Link>
          <Link href="/classroom" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium", pathname === "/classroom" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:bg-gray-50")}>
            <MonitorPlay className="w-5 h-5" />
            My Classroom
          </Link>
          <Link href="/assignments" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium", pathname === "/assignments" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:bg-gray-50")}>
            <FileText className="w-5 h-5" />
            Assignments
          </Link>
          <Link href="/exams" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium", pathname?.includes("/exams") || pathname?.includes("/results") ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:bg-gray-50")}>
            <ClipboardList className="w-5 h-5" />
            Exams
          </Link>
          <Link href="/library" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium", pathname === "/library" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:bg-gray-50")}>
            <Clock className="w-5 h-5" />
            My Library
          </Link>
        </nav>
      </div>

      <div className="mt-auto p-6">
        <Link href="/settings" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium mb-4", pathname === "/settings" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:bg-gray-50")}>
          <Settings className="w-5 h-5" />
          Settings
        </Link>
        
        <div className="relative">
          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100 transition-colors">
            <div className="w-10 h-10 border border-gray-200 bg-white rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
               <img src="https://ui-avatars.com/api/?name=DPS&background=random" alt="School Logo" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden flex-1">
              <p className="font-semibold text-gray-900 text-sm truncate">Delhi Public School</p>
              <p className="text-xs text-gray-500 truncate">Bokaro Steel City</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
