"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FileUploader } from "@/components/upload/FileUploader";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const [questionFile, setQuestionFile] = useState<File | null>(null);
  const [answerFile, setAnswerFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleStartMapping = async () => {
    if (!questionFile || !answerFile) return;

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("questionPaper", questionFile);
    formData.append("answerSheet", answerFile);

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
      const response = await fetch(`${backendUrl}/api/assessment/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload documents. Please try again.");
      }

      const data = await response.json();
      
      // Navigate to the extraction screen with the assessment ID
      router.push(`/extraction?id=${data.assessmentId}`);
      
    } catch (err: any) {
      console.error("Upload error:", err);
      setError(err.message || "An unexpected error occurred during upload.");
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center py-20 px-6 font-sans">
      
      <div className="text-center mb-6">
        <h1 className="text-[40px] font-bold tracking-tight text-gray-900 flex items-center justify-center flex-wrap gap-x-3 mb-2">
          Upload <span className="text-[#F25C43] bg-orange-100/50 px-3 py-1 rounded-xl">Question Paper & Answer Sheets</span>
        </h1>
        <p className="text-gray-600 text-[17px]">
          Upload both files to get started
        </p>
      </div>

      {/* Avatar Graphic placeholder */}
      <div className="relative mb-8 w-32 h-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-orange-100 rounded-full opacity-60 scale-125 animate-pulse"></div>
        <div className="absolute inset-0 bg-orange-200 rounded-full opacity-40 scale-150"></div>
        <div className="w-24 h-24 rounded-full overflow-hidden relative z-10 border-4 border-white shadow-xl">
           <img src="https://ui-avatars.com/api/?name=veda&length=4&background=random" alt="Avatar" className="w-full h-full object-cover" />
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center max-w-3xl w-full">
          <span className="font-semibold mr-2">Error:</span> {error}
        </div>
      )}

      <div className="bg-white/40 border border-white rounded-[40px] p-8 md:p-12 w-full max-w-4xl shadow-sm backdrop-blur-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FileUploader
            label="Upload"
            highlightText="Question Paper"
            accept="application/pdf,image/png,image/jpeg,image/webp"
            selectedFile={questionFile}
            onFileSelect={setQuestionFile}
          />
          
          <FileUploader
            label="Upload"
            highlightText="Answer Sheet"
            accept="application/pdf,image/png,image/jpeg,image/webp"
            selectedFile={answerFile}
            onFileSelect={setAnswerFile}
          />
        </div>
      </div>

      <div className="flex flex-col items-center mt-2">
        <Button
          onClick={handleStartMapping}
          disabled={!questionFile || !answerFile || isUploading}
          size="lg"
          className="bg-[#444444] hover:bg-[#222222] text-white rounded-full px-8 h-12 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
        >
          {isUploading ? "Uploading..." : "Start Mapping"}
          {!isUploading && <ArrowRight className="w-4 h-4 ml-2" />}
        </Button>
        <p className="text-gray-400 text-sm mt-4">
          Once both files are uploaded, you'll able to map answers with questions
        </p>
      </div>

    </div>
  );
}
