"use client";

import React, { useCallback, useState, useId } from "react";
import { Upload, X, FileText } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PreviewDrawer } from "./PreviewDrawer";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FileUploaderProps {
  label: string;
  highlightText?: string;
  subLabel?: string;
  accept: string;
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

export function FileUploader({
  label,
  highlightText = "",
  subLabel = "Max 10MB",
  accept,
  onFileSelect,
  selectedFile,
}: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const inputId = useId();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onFileSelect(file);
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
  };

  const openPreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPreviewOpen(true);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <>
      <div
        className={cn(
          "relative flex flex-col items-center justify-center w-full min-h-[160px] p-6 border-2 border-dashed rounded-3xl transition-all duration-200 cursor-pointer bg-white group hover:border-gray-300",
          isDragging ? "border-orange-500 bg-orange-50/50" : "border-gray-200"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => {
          if (!selectedFile) {
            document.getElementById(inputId)?.click();
          } else {
            setIsPreviewOpen(true);
          }
        }}
      >
        <input
          id={inputId}
          type="file"
          className="hidden"
          accept={accept}
          onChange={handleFileInput}
        />

        {selectedFile ? (
          <div className="relative flex items-center justify-center w-full h-full gap-4 group/item">
            <div className="w-10 h-10 bg-red-500 rounded flex items-center justify-center text-white flex-shrink-0 group-hover/item:scale-110 transition-transform">
               <span className="text-xs font-bold">PDF</span>
            </div>
            <div className="flex flex-col items-start">
              <h4 className="text-sm font-bold text-gray-900 line-clamp-1 max-w-[180px] group-hover/item:text-orange-500 transition-colors">
                {selectedFile.name}
              </h4>
              <p className="text-xs text-gray-500 font-medium">
                {formatFileSize(selectedFile.size)} • Click to preview
              </p>
            </div>
            <button
              onClick={removeFile}
              className="absolute -top-3 -right-3 w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors z-10 opacity-0 group-hover:opacity-100 shadow-sm"
              title="Remove file"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 text-gray-800">
               <Upload className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-1">
              {label} <span className="text-[#F25C43]">{highlightText}</span>
            </h3>
            <p className="text-xs text-gray-400 font-medium">{subLabel}</p>
          </div>
        )}
      </div>

      <PreviewDrawer 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        file={selectedFile} 
      />
    </>
  );
}
