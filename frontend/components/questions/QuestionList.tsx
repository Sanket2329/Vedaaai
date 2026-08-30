"use client";

import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionListProps {
  questions: any[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  expandAll?: boolean;
}

export function QuestionList({ questions, selectedId, onSelect, expandAll = false }: QuestionListProps) {
  return (
    <div className="w-full h-full flex flex-col overflow-y-auto p-6 bg-white space-y-4">
      {questions.map((q) => {
        const isSelected = q.id === selectedId;
        const score = q.grading?.score || 0;
        const max = q.maxMarks || 0;
        
        const scoreColor = score === 0 ? "text-red-500 bg-white" : "text-green-600 bg-white";
        
        return (
          <div
            key={q.id}
            onClick={() => onSelect(q.id)}
            className={cn(
              "w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer",
              isSelected 
                ? "border-orange-500" 
                : "border-gray-200 hover:border-gray-300"
            )}
          >
            <div className="flex gap-4">
              {/* Question Number Circle */}
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 mt-0.5",
                isSelected ? "bg-[#F25C43]" : "bg-gray-500"
              )}>
                {q.number}
              </div>
              
              {/* Question Text */}
              <div className="flex-1">
                <p className="text-[15px] text-gray-800 font-medium leading-relaxed">
                  {q.text}
                </p>
                
                {/* Expandable Feedback Area */}
                {(isSelected || expandAll) && q.grading?.feedback && (
                  <div className="mt-4 bg-gray-50 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-gray-900 mb-1">AI Feedback</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {q.grading.feedback}
                    </p>
                  </div>
                )}
              </div>
              
              {/* Score and Chevron */}
              <div className="flex items-start gap-4 ml-4">
                <div className={cn("font-bold text-sm", scoreColor)}>
                  {score}/{max}
                </div>
                <div className="text-gray-400 mt-0.5">
                  {(isSelected || expandAll) ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
