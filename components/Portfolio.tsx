"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Certificates } from "./Certificates";

export function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0 });
  const [selectedCase, setSelectedCase] = useState(0);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const { clientX, clientY } = e.touches[0];
    touchStart.current = { x: clientX, y: clientY };
  };

  // Yatay kaydırma ile projeler arasında geçiş
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    // Kısa dokunuşları ve dikey sayfa kaydırmayı yok say
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    const step = dx < 0 ? 1 : -1;
    setSelectedCase((i) => (i + step + projects.length) % projects.length);
  };

  const projects = [
    {
      id: 1,
      title: "Pembe Kare / Creativeus",
      category: "Düğün & Etkinlik Video Prodüksiyonu",
      description:
        "Gelin ve damat için sinematik video prodüksiyonları, mekan ve konsepte uygun renk düzenleme, özel müzik ve ses tasarımı ile kurumsal tanıtım filmi üretimi süreçleri.",
      details: [
        "Gelin & damat için sinematik video prodüksiyonları",
        "Mekan ve konsepte uygun renk düzenleme ve kurgu",
        "Projeye özel müzik ve ses tasarımı",
        "Markalar için kurumsal tanıtım filmi üretimi",
      ],
      color: "from-pink-500 to-rose-600",
      images: {
        thumbnail: "/assets/pembe-kare/thumbnail.jpg",
        hero: "/assets/pembe-kare/hero.jpg",
        gallery: [
          "/assets/pembe-kare/image1.jpg",
          "/assets/pembe-kare/image2.jpg",
          "/assets/pembe-kare/image3.jpg",
        ],
      },
    },
    {
      id: 2,
      title: "İstanbul Havalimanı (İGA)",
      category: "Kurumsal Video & Dijital İçerik",
      description:
        "Showreel çekimleri, profesyonel video içerik üretimi, sosyal medya içerikleri ve dijital operasyon süreçlerinin yönetimi.",
      details: [
        "Showreel çekimleri ve profesyonel video içerik üretimi",
        "Sosyal medya platformlarına özel içerik geliştirme",
        "Website tasarımı ve dijital varlıkların yapılandırılması",
        "Erişim ve performans verilerine dayalı düzenli raporlama",
        "Çekim süreçlerinde operasyon ve ekip koordinasyonu",
        "Reklam panoları içerik yönetimi ve raporlama",
      ],
      color: "from-blue-500 to-cyan-500",
      images: {
        thumbnail: "/assets/istanbul-havalimani/thumbnail.jpg",
        hero: "/assets/istanbul-havalimani/hero.jpg",
        gallery: [
          "/assets/istanbul-havalimani/image1.jpg",
          "/assets/istanbul-havalimani/image2.jpg",
          "/assets/istanbul-havalimani/image3.jpg",
        ],
      },
    },
    {
      id: 3,
      title: "Lumora Beauty Center",
      category: "Kapsamlı Marka Geliştirme & Dijital Pazarlama",
      description:
        "Sıfırdan marka oluşturma, sosyal medya yönetimi, dijital pazarlama kampanyaları ve influencer marketing süreçlerinin tamamı.",
      details: [
        "Sıfırdan marka kimliği oluşturma (isim, logo, renk paleti, tabela)",
        "Instagram, TikTok ve Facebook hesaplarının kurulumu ve yapılandırılması",
        "Meta Business ve reklam altyapısının hazırlanması",
        "Meta Ads, TikTok Ads ve Google Ads kampanya yönetimi",
        "Hedef kitle analizi ve pazarlama stratejisi oluşturma",
        "Website tasarımı ve dijital vitrin oluşturma",
        "Influencer marketing süreçlerinin planlanması ve yönetimi",
      ],
      color: "from-purple-500 to-pink-600",
      images: {
        thumbnail: "/assets/lumora-beauty/thumbnail.jpg",
        hero: "/assets/lumora-beauty/hero.jpg",
        gallery: [
          "/assets/lumora-beauty/image1.jpg",
          "/assets/lumora-beauty/image2.jpg",
          "/assets/lumora-beauty/image3.jpg",
        ],
      },
    },
    {
      id: 4,
      title: "Yol Bizim (YouTube Kanalı)",
      category: "YouTube Kanal Yönetimi & Video İçerik",
      description:
        "YouTube platformu için video içerik üretimi, kanal stratejisi, optimizasyon ve monetizasyon süreçlerinin yönetimi.",
      details: [
        "YouTube platformuna uygun video içerik üretimi ve yayın planlama",
        "Hedef kitle analizi ve içerik stratejisi",
        "Video içeriklerine uygun kurgu ve hikaye akışı tasarımı",
        "İzlenme artırmaya yönelik reklam kampanyaları yönetimi",
        "Thumbnail ve başlık optimizasyonu",
      ],
      color: "from-red-500 to-orange-500",
      images: {
        thumbnail: "/assets/yol-bizim/thumbnail.jpg",
        hero: "/assets/yol-bizim/hero.jpg",
        gallery: [
          "/assets/yol-bizim/image1.jpg",
          "/assets/yol-bizim/image2.jpg",
          "/assets/yol-bizim/image3.jpg",
        ],
      },
    },
  ];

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

  const currentProject = projects[selectedCase];

  return (
    <section id="portfolio" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 right-10 w-96 h-96 bg-linear-to-br from-indigo-500/10 to-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10"
        ref={ref}
      >
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        ></motion.div>

        {/* Projects Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h3
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            <span className="gradient-text">Referans Projeler ve Katkılar</span>
          </motion.h3>

          {/* Project Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {projects.map((project, index) => (
              <motion.button
                key={project.id}
                variants={itemVariants}
                onClick={() => setSelectedCase(index)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedCase === index
                    ? "bg-linear-to-r from-indigo-500 to-purple-600 text-white"
                    : "glass border border-white/20 text-gray-300 hover:border-white/40"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {project.title}
              </motion.button>
            ))}
          </div>

          {/* Selected Project Details */}
          <div
            className="touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              key={selectedCase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass border border-white/10 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`inline-flex p-3 rounded-lg bg-linear-to-r ${currentProject.color}`}
                >
                  <Play className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white">
                    {currentProject.title}
                  </h4>
                  <p className="text-gray-400">{currentProject.category}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed">
                {currentProject.description}
              </p>

              <div className="space-y-4">
                {currentProject.details.map((detail, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-linear-to-r from-indigo-400 to-purple-400 mt-2 shrink-0" />
                    <span className="text-gray-300">{detail}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex justify-center items-center gap-4 mt-12"
        >
          <motion.button
            onClick={() =>
              setSelectedCase(
                selectedCase > 0 ? selectedCase - 1 : projects.length - 1,
              )
            }
            className="p-3 glass border border-white/20 rounded-xl hover:border-white/40 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={20} className="text-gray-300" />
          </motion.button>

          <span className="text-gray-400 text-sm">
            {selectedCase + 1} / {projects.length}
          </span>

          <motion.button
            onClick={() =>
              setSelectedCase(
                selectedCase < projects.length - 1 ? selectedCase + 1 : 0,
              )
            }
            className="p-3 glass border border-white/20 rounded-xl hover:border-white/40 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowRight size={20} className="text-gray-300" />
          </motion.button>
        </motion.div>

        <Certificates />
      </div>
    </section>
  );
}
