"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { QuestionList } from "@/components/questions/QuestionList";
import { AnswerViewer } from "@/components/answer-viewer/AnswerViewer";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="flex h-[calc(100vh-64px)] items-center justify-center bg-[#F2F2F2] text-gray-500 w-full">Loading results...</div>}>
      <ResultsContent />
    </Suspense>
  );
}

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const assessmentId = searchParams?.get("id");

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isExpandedAll, setIsExpandedAll] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const toggleExpandAll = () => {
    const newState = !isExpandedAll;
    setIsExpandedAll(newState);
    if (newState) {
      setShowPreview(false);
    }
  };

  useEffect(() => {
    if (!assessmentId) {
      router.replace("/");
      return;
    }

    const fetchResults = async () => {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
        const res = await fetch(`${backendUrl}/api/assessment/${assessmentId}/results`);
        if (res.ok) {
          const resultData = await res.json();
          setData(resultData);
          
          if (resultData.questions && resultData.questions.length > 0) {
            setSelectedQuestionId(resultData.questions[0].id);
            if (resultData.questions[0].answer?.pages?.[0]) {
              setCurrentPage(resultData.questions[0].answer.pages[0]);
            }
          }
        } else {
          setMockData();
        }
      } catch (err) {
        console.error("Failed to fetch results", err);
        setMockData();
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [assessmentId, router]);

  const setMockData = () => {
    setData({
      assessmentId: assessmentId,
      questionPaper: { filename: "science-test.pdf", pages: 1 },
      answerSheet: { filename: "john-answers.jpg", pages: 2 },
      summary: { score: 4.0, maxScore: 7.0, answered: 2, unanswered: 1 },
      questions: [
        {
          id: "q1", number: "1", displayNumber: "1.", text: "Which blood vessel carries blood away from the heart?", order: 1, maxMarks: 2,
          status: "answered",
          answer: { regionIds: ["reg_1"], pages: [1], text: "Arteries" },
          grading: { score: 2, maxScore: 2, status: "correct", feedback: "Correct." }
        },
        {
          id: "q2", number: "2", displayNumber: "2.", text: "Which of the following organelles is primarily involved in photosynthesis?", order: 2, maxMarks: 2,
          status: "answered",
          answer: { regionIds: ["reg_2"], pages: [1], text: "Chloroplasts" },
          grading: { score: 2, maxScore: 2, status: "correct", feedback: "Excellent work! You correctly identified the chloroplast as the organelle responsible for photosynthesis. Keep it up!" }
        },
        {
          id: "q3", number: "3", displayNumber: "3.", text: "Explain the role of chloroplasts in photosynthesis, naming the main pigments involved and briefly outlining the two major stages of the process.", order: 3, maxMarks: 2,
          status: "answered",
          grading: { score: 2, maxScore: 2, status: "correct", feedback: "Good answer." }
        },
        {
          id: "q4", number: "4", displayNumber: "4.", text: "Describe the flow of blood through the human heart starting from the right atrium and ending at the aorta; include the names of valves crossed.", order: 4, maxMarks: 2,
          status: "answered",
          grading: { score: 0, maxScore: 2, status: "incorrect", feedback: "Incorrect explanation." }
        },
        {
          id: "q5", number: "5", displayNumber: "5.", text: "Draw a labelled diagram of an alveolus showing capillaries and air space...", order: 5, maxMarks: 2,
          status: "answered",
          grading: { score: 2, maxScore: 2, status: "correct", feedback: "Good diagram." }
        }
      ],
      unmatchedRegions: [
        {
          page: 1,
          regionId: "reg_1",
          bbox: { x: 0.1, y: 0.1, width: 0.4, height: 0.1 },
          questionLabel: "1"
        },
        {
          page: 1,
          regionId: "reg_2",
          bbox: { x: 0.1, y: 0.3, width: 0.8, height: 0.2 },
          questionLabel: "2"
        }
      ]
    });
  };

  const handleSelectQuestion = (id: string) => {
    setSelectedQuestionId(id);
    const q = data?.questions.find((q: any) => q.id === id);
    if (q && q.answer?.pages?.length > 0) {
      setCurrentPage(q.answer.pages[0]);
    }
  };

  if (loading) {
    return <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-[#F2F2F2] text-gray-500 w-full">Loading results...</div>;
  }

  if (!data) {
    return <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-[#F2F2F2] text-red-500 w-full">Failed to load results.</div>;
  }

  const activeQuestion = data.questions.find((q: any) => q.id === selectedQuestionId);
  const activeRegionIds = activeQuestion?.answer?.regionIds || [];

  return (
    <div className="flex h-screen w-full bg-[#F2F2F2] overflow-hidden p-4 gap-4">
      {/* Left Pane - Questions List */}
      <div className={cn("flex flex-col bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300", showPreview ? "w-1/2" : "w-full")}>
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <h2 className="font-bold text-gray-900 text-lg">Extracted Questions <span className="font-normal text-gray-500 text-sm">(from question paper)</span></h2>
          <div className="flex gap-2 items-center">
            {!showPreview && (
              <button 
                onClick={() => setShowPreview(true)}
                className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors bg-white border border-gray-200 px-4 py-1.5 rounded-full"
              >
                Show Answer Sheet
              </button>
            )}
            <button 
              onClick={toggleExpandAll}
              className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors bg-white border border-gray-200 px-4 py-1.5 rounded-full"
            >
              {isExpandedAll ? "Collapse All" : "Expand All"}
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <QuestionList 
            questions={data.questions}
            selectedId={selectedQuestionId}
            onSelect={handleSelectQuestion}
            expandAll={isExpandedAll}
          />
        </div>
      </div>
      
      {/* Right Pane - Answer Sheet Viewer */}
      {showPreview && (
        <div className="w-1/2 flex flex-col bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <AnswerViewer 
            imageUrl={`${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/uploads/${assessmentId}_as_page_${currentPage}.jpg`} 
            regions={data.unmatchedRegions} 
            activeRegionIds={activeRegionIds}
            currentPage={currentPage}
            totalPages={data.answerSheet.pages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
}
