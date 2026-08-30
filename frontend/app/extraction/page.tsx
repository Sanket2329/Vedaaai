"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

type ProcessStatus = 
  | "uploading" 
  | "extracting_questions" 
  | "analyzing_answers" 
  | "mapping" 
  | "grading" 
  | "completed" 
  | "error";

interface StatusResponse {
  status: ProcessStatus;
  progress: number;
  message: string;
}

export default function ExtractionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F2F2F2] flex items-center justify-center">Loading...</div>}>
      <ExtractionContent />
    </Suspense>
  );
}

function ExtractionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const assessmentId = searchParams?.get("id");

  const [currentStatus, setCurrentStatus] = useState<ProcessStatus>("uploading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!assessmentId) {
      router.replace("/");
      return;
    }

    // Start processing
    const startProcessing = async () => {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
        await fetch(`${backendUrl}/api/assessment/${assessmentId}/process`, {
          method: "POST",
        });
      } catch (err) {
        console.error("Failed to start processing", err);
        setError("Failed to start processing. Please try again.");
      }
    };

    startProcessing();

    // Poll status
    const interval = setInterval(async () => {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
        const res = await fetch(`${backendUrl}/api/assessment/${assessmentId}/status`);
        
        if (res.ok) {
          const data: StatusResponse = await res.json();
          setCurrentStatus(data.status);

          if (data.status === "completed") {
            clearInterval(interval);
            router.push(`/results?id=${assessmentId}`);
          }
        }
      } catch (err) {
        console.error("Polling error", err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [assessmentId, router]);

  if (error) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-[#F2F2F2] flex flex-col items-center justify-center p-6 w-full">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
            <span className="text-3xl font-bold">!</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Processing Error</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button 
            onClick={() => router.push("/")}
            className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center p-6 w-full font-sans">
      <div className="flex flex-col items-center justify-center animate-pulse duration-1000">
        <div className="text-[#F25C43] mb-6">
          <Sparkles className="w-24 h-24 stroke-1 fill-[#F25C43]" />
        </div>
        <h1 className="text-[32px] font-bold text-gray-900 tracking-tight mb-2">
          Extracting...
        </h1>
        <p className="text-[17px] text-gray-500 font-medium">
          This may take a while
        </p>
      </div>
    </div>
  );
}
