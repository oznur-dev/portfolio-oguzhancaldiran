"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";

type StudyItem =
  | { type: "video"; src: string; poster: string; alt: string }
  | { type: "image"; src: string; alt: string };

const studyItems: StudyItem[] = [
  {
    type: "video",
    src: "/assets/studies/showreel.mp4",
    poster: "/assets/studies/posters/showreel.jpg",
    alt: "Antalya videographer Oğuzhan Çaldıran showreel",
  },
  {
    type: "video",
    src: "/assets/studies/vid-1.mp4",
    poster: "/assets/studies/posters/vid-1.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 1",
  },
  {
    type: "video",
    src: "/assets/studies/vid-2.mp4",
    poster: "/assets/studies/posters/vid-2.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 2",
  },
  {
    type: "video",
    src: "/assets/studies/vid-3.mp4",
    poster: "/assets/studies/posters/vid-3.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 3",
  },
  {
    type: "video",
    src: "/assets/studies/vid-4.mp4",
    poster: "/assets/studies/posters/vid-4.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 4",
  },
  {
    type: "video",
    src: "/assets/studies/vid-5.mp4",
    poster: "/assets/studies/posters/vid-5.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 5",
  },
  {
    type: "video",
    src: "/assets/studies/vid-6.mp4",
    poster: "/assets/studies/posters/vid-6.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 6",
  },
  {
    type: "video",
    src: "/assets/studies/Yol.mp4",
    poster: "/assets/studies/posters/Yol.jpg",
    alt: "Oğuzhan Çaldıran video çekimi ve kurgu çalışması 7",
  },
  {
    type: "image",
    src: "/assets/studies/beauty.jpeg",
    alt: "Güzellik merkezi için hazırlanan görsel çalışma 1",
  },
  {
    type: "image",
    src: "/assets/studies/beauty-2.jpeg",
    alt: "Güzellik merkezi için hazırlanan görsel çalışma 2",
  },
];

// TODO: Google Drive klasör linki eklenecek
const ALL_PROJECTS_URL =
  "https://drive.google.com/drive/folders/1iiDJ0CUpYKxfnmLiMxtESFr2GbJE31rn?usp=sharing";

export function Studies() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0 });
  const [selectedMedia, setSelectedMedia] = useState<StudyItem | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "right" ? 280 : -280,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMedia(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      {/* Studies / Media Section */}
      <motion.div
        id="studies"
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mt-24 pt-16 border-t border-white/10 scroll-mt-8"
      >
        <motion.h3
          variants={itemVariants}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          <span className="gradient-text">Çalışmalar</span>
        </motion.h3>

        <motion.div variants={itemVariants}>
          <div className="relative">
            {/* Left arrow */}
            <button
              onClick={() => scrollCarousel("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-2 glass border border-white/20 rounded-xl hover:border-white/50 text-gray-300 hover:text-white transition-all duration-200"
              aria-label="Geri"
            >
              <ArrowLeft size={20} />
            </button>

            <div
              ref={carouselRef}
              className="flex gap-5 overflow-x-auto hide-scrollbar px-6"
            >
              {studyItems.map((item) => (
                <button
                  key={item.src}
                  onClick={() => setSelectedMedia(item)}
                  className="group relative flex-none w-72 h-40.5 rounded-xl overflow-hidden bg-[#0d0d1a] border border-white/10 hover:border-indigo-500/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Image
                    src={item.type === "video" ? item.poster : item.src}
                    alt={item.alt}
                    fill
                    className="object-contain"
                    sizes="288px"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    {item.type === "video" && (
                      <div className="w-12 h-12 rounded-full bg-white/20 group-hover:bg-indigo-500/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                        <Play size={20} className="text-white ml-0.5" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Right arrow */}
            <button
              onClick={() => scrollCarousel("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-2 glass border border-white/20 rounded-xl hover:border-white/50 text-gray-300 hover:text-white transition-all duration-200"
              aria-label="İleri"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* All Projects CTA */}
        <motion.div variants={itemVariants} className="mt-12 text-center">
          <motion.a
            href={ALL_PROJECTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 bg-linear-to-r from-indigo-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold text-base shadow-lg shadow-indigo-500/30 hover:shadow-purple-500/60 transition-shadow duration-300"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Tüm Çalışmaları Gör
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Media Modal */}
      {selectedMedia &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            onClick={() => setSelectedMedia(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute -top-10 right-0 p-2 rounded-full glass border border-white/20 hover:border-white/50 text-gray-300 hover:text-white transition-all duration-200"
                aria-label="Kapat"
              >
                <X size={20} />
              </button>
              {selectedMedia.type === "video" ? (
                <video
                  src={selectedMedia.src}
                  poster={selectedMedia.poster}
                  controls
                  autoPlay
                  playsInline
                  className="w-full rounded-xl max-h-[80vh]"
                />
              ) : (
                <div className="relative w-full rounded-xl overflow-hidden max-h-[80vh] flex items-center justify-center">
                  <Image
                    src={selectedMedia.src}
                    alt={selectedMedia.alt}
                    width={1200}
                    height={900}
                    className="object-contain rounded-xl max-h-[80vh] w-auto h-auto"
                  />
                </div>
              )}
            </motion.div>
          </motion.div>,
          document.body,
        )}
    </>
  );
}
