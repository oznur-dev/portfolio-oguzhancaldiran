"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const certificates = [
  { src: "/assets/sertificates/stf.png" },
  { src: "/assets/sertificates/stf-1.jpg" },
  { src: "/assets/sertificates/stf-2.png" },
  { src: "/assets/sertificates/stf-4.png" },
];

export function Certificates() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0 });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => ((i ?? 0) + 1) % certificates.length);
      if (e.key === "ArrowLeft")
        setLightboxIndex(
          (i) => ((i ?? 0) - 1 + certificates.length) % certificates.length,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      {/* Certificates Section */}
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mt-24"
      >
        <motion.h3
          variants={itemVariants}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          <span className="gradient-text">Sertifikalar</span>
        </motion.h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {certificates.map((cert, index) => (
            <motion.button
              key={cert.src}
              variants={itemVariants}
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-4/3 rounded-xl overflow-hidden glass border border-white/10 hover:border-indigo-500/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <Image
                src={cert.src}
                alt={`Oğuzhan Çaldıran dijital pazarlama sertifikası ${index + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Lightbox */}
      {lightboxIndex !== null &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute -top-10 right-0 p-2 rounded-full glass border border-white/20 hover:border-white/50 text-gray-300 hover:text-white transition-all duration-200"
                aria-label="Kapat"
              >
                <X size={20} />
              </button>

              <div className="relative w-full max-h-[80vh] min-h-[200px] aspect-video">
                <Image
                  src={certificates[lightboxIndex].src}
                  alt={`Sertifika ${lightboxIndex + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="rounded-xl object-contain"
                  priority
                />
              </div>

              {/* Prev */}
              <button
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + certificates.length) %
                      certificates.length,
                  )
                }
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 p-2 glass border border-white/20 rounded-xl hover:border-white/50 text-gray-300 hover:text-white transition-all duration-200"
                aria-label="Önceki"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next */}
              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % certificates.length)
                }
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 p-2 glass border border-white/20 rounded-xl hover:border-white/50 text-gray-300 hover:text-white transition-all duration-200"
                aria-label="Sonraki"
              >
                <ChevronRight size={22} />
              </button>

              <p className="text-center text-gray-400 text-sm mt-4">
                {lightboxIndex + 1} / {certificates.length}
              </p>
            </motion.div>
          </motion.div>,
          document.body,
        )}
    </>
  );
}
