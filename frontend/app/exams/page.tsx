import React from "react";
import { ClipboardList, Plus, FileText, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function ExamsPage() {
  const exams = [
    { id: "E001", name: "Class 10 Science Midterm", subject: "Science", status: "Active", pendingGrading: 12, date: "Oct 12" },
    { id: "E002", name: "Class 10 Math Unit Test", subject: "Mathematics", status: "Active", pendingGrading: 5, date: "Oct 15" },
    { id: "E003", name: "Class 9 English Grammar", subject: "English", status: "Completed", pendingGrading: 0, date: "Sep 28" },
    { id: "E004", name: "Class 8 Social Studies Quiz", subject: "Social Studies", status: "Upcoming", pendingGrading: 0, date: "Oct 25" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 w-full h-[calc(100vh-64px)] custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Exams & Assessments</h1>
            <p className="text-gray-500">Manage your mock exams and grade student submissions.</p>
          </div>
          
          <Link href="/exams/upload" className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2 shadow-sm">
            <Plus className="w-5 h-5" />
            Grade New Assessment
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <div key={exam.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:border-orange-300 hover:shadow-md transition-all group cursor-pointer flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
                    <ClipboardList className="w-6 h-6" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    exam.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-200' :
                    exam.status === 'Upcoming' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                    'bg-gray-100 text-gray-600 border border-gray-200'
                  }`}>
                    {exam.status}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-1">{exam.name}</h3>
                <p className="text-sm font-medium text-gray-500 mb-4">{exam.subject}</p>
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>{exam.pendingGrading} submissions to grade</span>
                </div>
              </div>
              
              <div className="bg-gray-50/50 border-t border-gray-100 px-6 py-4 flex justify-between items-center group-hover:bg-orange-50 transition-colors">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{exam.date}</span>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
