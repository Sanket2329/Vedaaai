"use client";

import React, { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface AnswerRegion {
  page: number;
  regionId: string;
  bbox: BoundingBox;
  questionLabel?: string;
}

interface AnswerViewerProps {
  imageUrl: string;
  regions: AnswerRegion[];
  activeRegionIds: string[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function AnswerViewer({
  imageUrl,
  regions,
  activeRegionIds,
  currentPage,
  totalPages,
  onPageChange
}: AnswerViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  
  const [zoom, setZoom] = useState(1);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setZoom(1);
  }, [imageUrl]);

  const handleImageLoad = () => {
    if (imageRef.current) {
      setImageSize({
        width: imageRef.current.clientWidth,
        height: imageRef.current.clientHeight
      });
    }
  };

  useEffect(() => {
    const handleResize = () => handleImageLoad();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.5));

  const pageRegions = regions.filter(r => r.page === currentPage);

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa] w-full">
      {/* Dark Toolbar */}
      <div className="h-14 bg-[#333333] flex items-center justify-between px-6 flex-shrink-0">
        <h3 className="font-semibold text-white text-sm">Answer Sheet</h3>
        
        <div className="flex items-center gap-6">
          {/* Zoom Controls */}
          <div className="flex items-center gap-3 bg-[#444444] rounded-full px-3 py-1.5">
            <button onClick={handleZoomOut} className="hover:bg-[#555555] rounded-full p-0.5 transition-colors">
              <Minus className="w-4 h-4 text-gray-300" />
            </button>
            <span className="text-xs font-medium w-10 text-center text-white">
              {Math.round(zoom * 100)}%
            </span>
            <button onClick={handleZoomIn} className="hover:bg-[#555555] rounded-full p-0.5 transition-colors">
              <Plus className="w-4 h-4 text-gray-300" />
            </button>
          </div>
          
          {/* Page Controls */}
          <div className="flex items-center gap-3 bg-[#444444] rounded-full px-3 py-1.5">
            <button 
              onClick={() => onPageChange(currentPage - 1)} 
              disabled={currentPage <= 1}
              className="hover:bg-[#555555] rounded-full p-0.5 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronLeft className="w-4 h-4 text-gray-300" />
            </button>
            <span className="text-xs font-medium w-[70px] text-center text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button 
              onClick={() => onPageChange(currentPage + 1)} 
              disabled={currentPage >= totalPages}
              className="hover:bg-[#555555] rounded-full p-0.5 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Image Canvas */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-auto p-4 relative flex items-start justify-center bg-[#E5E5E5]"
      >
        <div 
          className="relative inline-block transition-transform duration-200 origin-top bg-white shadow-sm"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* Base Image */}
          <img 
            ref={imageRef}
            src={imageUrl} 
            alt={`Answer sheet page ${currentPage}`}
            className="block max-w-full h-auto object-contain pointer-events-none"
            onLoad={handleImageLoad}
          />
          
          {/* Highlight Overlays */}
          {imageSize.width > 0 && pageRegions.map((region) => {
            const isActive = activeRegionIds.includes(region.regionId);
            if (!isActive) return null;
            
            const top = region.bbox.y * imageSize.height;
            const left = region.bbox.x * imageSize.width;
            const width = region.bbox.width * imageSize.width;
            const height = region.bbox.height * imageSize.height;
            
            return (
              <div 
                key={region.regionId}
                className="absolute border-[3px] border-[#34C759] pointer-events-none transition-all duration-300 rounded-md bg-[#34C759]/10 shadow-[0_0_15px_rgba(52,199,89,0.3)] z-20"
                style={{
                  top: `${top}px`,
                  left: `${left}px`,
                  width: `${width}px`,
                  height: `${height}px`,
                }}
              >
                {region.questionLabel && (
                  <div className="absolute -top-4 -left-1 bg-[#34C759] text-white text-[11px] font-bold px-2 py-0.5 rounded-sm">
                    Q{region.questionLabel}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
