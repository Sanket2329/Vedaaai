import React from "react";
import { Users, MoreVertical } from "lucide-react";

export default function ClassroomPage() {
  const classes = [
    { id: 1, name: "Class 10 - Section A", subject: "Mathematics", students: 34, color: "bg-blue-500", grade: "10" },
    { id: 2, name: "Class 10 - Section B", subject: "Science", students: 32, color: "bg-green-500", grade: "10" },
    { id: 3, name: "Class 9 - Section A", subject: "English", students: 40, color: "bg-purple-500", grade: "9" },
    { id: 4, name: "Class 8 - Section C", subject: "Social Studies", students: 38, color: "bg-orange-500", grade: "8" },
    { id: 5, name: "Class 7 - Section A", subject: "Mathematics", students: 35, color: "bg-indigo-500", grade: "7" },
    { id: 6, name: "Class 6 - Section B", subject: "Science", students: 30, color: "bg-pink-500", grade: "6" },
    { id: 7, name: "Class 5 - Section A", subject: "English", students: 42, color: "bg-teal-500", grade: "5" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 w-full h-[calc(100vh-64px)] custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Classroom</h1>
            <p className="text-gray-500">Manage your active classes and subjects.</p>
          </div>
          <button className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-5 py-2.5 rounded-full transition-colors">
            + Add New Class
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {classes.map((cls) => (
            <div key={cls.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
              <div className={`${cls.color} h-24 p-5 flex items-start justify-between relative overflow-hidden`}>
                <div className="relative z-10 text-white">
                  <h3 className="font-bold text-lg">{cls.name}</h3>
                  <p className="opacity-90 text-sm font-medium">{cls.subject}</p>
                </div>
                <button className="text-white/80 hover:text-white relative z-10">
                  <MoreVertical className="w-5 h-5" />
                </button>
                {/* Decorative circle */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
              </div>
              
              <div className="p-5">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span className="font-medium">{cls.students} Students</span>
                  </div>
                  <div className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">
                    Grade {cls.grade}
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-100 flex gap-2">
                  <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-xl text-sm font-semibold transition-colors">
                    View Roster
                  </button>
                  <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-xl text-sm font-semibold transition-colors">
                    Attendance
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
