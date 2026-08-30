"use client";

import React, { useEffect } from "react";
import { X, FileText } from "lucide-react";

interface PreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  file: File | null;
}

export function PreviewDrawer({ isOpen, onClose, file }: PreviewDrawerProps) {
  // Prevent scrolling on body when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !file) return null;

  const fileUrl = URL.createObjectURL(file);
  const isImage = file.type.startsWith('image/');
  const isPdf = file.type === 'application/pdf';

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-40 transition-opacity backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-red-50 rounded flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <h3 className="text-sm font-bold text-gray-900 truncate">{file.name}</h3>
              <p className="text-xs text-gray-500 font-medium">
                {(file.size / (1024 * 1024)).toFixed(2)} MB • Document Preview
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-4 flex-shrink-0"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-gray-50/50 p-6 flex items-center justify-center">
          {isImage ? (
            <img 
              src={fileUrl} 
              alt="Preview" 
              className="max-w-full max-h-full object-contain rounded-lg shadow-sm border border-gray-200 bg-white"
            />
          ) : isPdf ? (
            <iframe 
              src={fileUrl + "#toolbar=0"} 
              className="w-full h-full rounded-lg shadow-sm border border-gray-200 bg-white"
              title="PDF Preview"
            />
          ) : (
            <div className="text-gray-500 text-sm">Preview not available for this file type.</div>
          )}
        </div>
      </div>
    </>
  );
}
