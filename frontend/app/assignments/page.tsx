import React from "react";
import { Search, Filter, Download, ChevronRight } from "lucide-react";

export default function AssignmentsPage() {
  const students = [
    { id: "S001", name: "Aarav Patel", grade: "10-A", lastAssignment: "Science Midterm", score: 95, status: "Graded", date: "Oct 12" },
    { id: "S002", name: "Riya Sharma", grade: "10-A", lastAssignment: "Science Midterm", score: 88, status: "Graded", date: "Oct 12" },
    { id: "S003", name: "Rohan Kumar", grade: "9-B", lastAssignment: "Math Quiz 4", score: 0, status: "Pending", date: "Oct 14" },
    { id: "S004", name: "Priya Singh", grade: "10-A", lastAssignment: "Science Midterm", score: 92, status: "Graded", date: "Oct 12" },
    { id: "S005", name: "Arjun Reddy", grade: "8-C", lastAssignment: "History Essay", score: 75, status: "Graded", date: "Oct 10" },
    { id: "S006", name: "Ananya Gupta", grade: "10-A", lastAssignment: "Science Midterm", score: 100, status: "Graded", date: "Oct 12" },
    { id: "S007", name: "Vihaan Das", grade: "9-B", lastAssignment: "Math Quiz 4", score: 0, status: "Pending", date: "Oct 14" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 w-full h-[calc(100vh-64px)] custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Assignments & Scores</h1>
            <p className="text-gray-500">Track student progress and recent grading results.</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white border border-gray-200 text-gray-700 font-medium px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-5 py-2.5 rounded-xl transition-colors">
              + New Assignment
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="relative w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filter by Class
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4 font-semibold">Student Name</th>
                  <th className="px-6 py-4 font-semibold">Class</th>
                  <th className="px-6 py-4 font-semibold">Last Assignment</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Score</th>
                  <th className="px-6 py-4 font-semibold"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center font-bold text-xs text-gray-600">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{student.name}</div>
                          <div className="text-xs text-gray-500">{student.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {student.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{student.lastAssignment}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{student.date}</td>
                    <td className="px-6 py-4">
                      {student.status === "Graded" ? (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                          Graded
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-200">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {student.status === "Graded" ? (
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-gray-900 w-8">{student.score}%</span>
                          <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${student.score >= 90 ? 'bg-green-500' : student.score >= 75 ? 'bg-blue-500' : 'bg-orange-500'}`}
                              style={{ width: `${student.score}%` }}
                            ></div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400 font-medium">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 group-hover:text-gray-900 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
