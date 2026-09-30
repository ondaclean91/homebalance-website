import React, { useState } from "react";
import { Play } from "lucide-react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";

interface VideoShowcaseSectionProps {
  title?: string;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  title = "홈밸런스 대표의 서비스 기준",
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="home-video-section"
      className="py-24 bg-[#f0f6fc] text-slate-900 border-b border-sky-100 overflow-hidden relative"
    >
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-200/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {title}
          </h2>
        </div>

        {/* Video Player Box */}
        <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-sky-700/50 bg-slate-900 group">
          <div className="aspect-video w-full relative flex items-center justify-center">
            {!isPlaying ? (
              <>
                {/* Thumbnail / Poster Image Placeholder */}
                <div className="absolute inset-0 bg-slate-950">
                  <ImagePlaceholder
                    label="홈밸런스 시공 현장 홍보 영상"
                    subLabel="home-balance-master-sketch.mp4 (Thumbnail)"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    aspectRatio="aspect-video"
                    minHeight="min-h-[400px]"
                    dark={true}
                  />
                </div>

                {/* Dark Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />

                {/* Play Button Overlay */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#1b589f] text-white flex items-center justify-center shadow-2xl hover:scale-110 hover:bg-sky-600 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(27,88,159,0.8)] cursor-pointer"
                  aria-label="시공 영상 재생"
                >
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-white ml-1" />
                </button>
              </>
            ) : (
              /* Embedded Video Player (Simulated YouTube / HTML5 video iframe) */
              <div className="absolute inset-0 w-full h-full bg-black flex items-center justify-center">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0"
                  title="홈밸런스 시공 현장 영상"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
