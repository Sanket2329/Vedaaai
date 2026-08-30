import React from "react";
import { Search, Folder, File, Clock, Download, ExternalLink, Filter } from "lucide-react";

export default function LibraryPage() {
  const documents = [
    { id: "DOC-101", name: "Science Midterm Question Paper 2023", type: "Question Paper", subject: "Science", size: "2.4 MB", date: "Oct 12, 2023" },
    { id: "DOC-102", name: "Science Midterm Answer Key (Official)", type: "Answer Key", subject: "Science", size: "1.1 MB", date: "Oct 12, 2023" },
    { id: "DOC-103", name: "Math Quiz 4 (Polynomials)", type: "Question Paper", subject: "Mathematics", size: "1.8 MB", date: "Sep 28, 2023" },
    { id: "DOC-104", name: "History Essay Assignment", type: "Assignment", subject: "History", size: "0.5 MB", date: "Sep 15, 2023" },
    { id: "DOC-105", name: "English Grammar Test", type: "Question Paper", subject: "English", size: "3.2 MB", date: "Sep 05, 2023" },
    { id: "DOC-106", name: "Chemistry Lab Manual", type: "Reference", subject: "Science", size: "5.7 MB", date: "Aug 20, 2023" },
  ];

  const folders = [
    { name: "Mathematics 10th Grade", count: 12, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Science Question Papers", count: 8, color: "text-green-500", bg: "bg-green-50" },
    { name: "2022 Final Exams", count: 24, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "English Assignments", count: 15, color: "text-orange-500", bg: "bg-orange-50" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 w-full h-[calc(100vh-64px)] custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Library</h1>
            <p className="text-gray-500">Access your previously uploaded question papers and answer keys.</p>
          </div>
          <button className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-5 py-2.5 rounded-xl transition-colors">
            + Upload Document
          </button>
        </div>

        {/* Folders Grid */}
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Access Folders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {folders.map((folder, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start gap-4 hover:border-orange-300 hover:shadow-sm cursor-pointer transition-all">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${folder.bg} ${folder.color}`}>
                <Folder className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 line-clamp-1">{folder.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{folder.count} files</p>
              </div>
            </div>
          ))}
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <h2 className="text-lg font-bold text-gray-900">Recent Documents</h2>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search library..." 
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>
              <button className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4 font-semibold">Document Name</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Subject</th>
                  <th className="px-6 py-4 font-semibold">Size</th>
                  <th className="px-6 py-4 font-semibold">Date Added</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                          <File className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-gray-900">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{doc.subject}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{doc.size}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        {doc.date}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-500 hover:text-orange-500 hover:bg-orange-50 rounded transition-colors" title="Download">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors" title="Open">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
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
