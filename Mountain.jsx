"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Mountain() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const images = [
    { src: "/Cardamom/k1.jpg", alt: "Cardamom Place 1" },
    { src: "/Cardamom/k2.jpg", alt: "Cardamom Place 2" },
    { src: "/Cardamom/k3.jpg", alt: "Cardamom Place 3" },
    { src: "/Cardamom/k4.jpg", alt: "Cardamom Place 4" },
  ];

  const openGallery = () => setSelectedIndex(0);
  const closeGallery = () => setSelectedIndex(null);

  const nextImage = () =>
    setSelectedIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div>
      {/* Header Section */}
      <div className="w-full justify-between flex items-center py-10">
        <motion.span
          className="text-2xl font-medium md:text-3xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Cardamom Mountains
        </motion.span>

        <motion.span
          whileHover={{ scale: 1.1, backgroundColor: "rgba(59,130,246,0.2)" }}
          className="text-xl font-medium px-3 py-1 rounded-xl border-2 border-blue-500 cursor-pointer transition"
          onClick={openGallery}
        >
          View all
        </motion.span>
      </div>

      {/* Grid Section */}
      <motion.div
        className="w-full grid gap-3 py-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.2 }}
      >
        {images.map((item, index) => (
          <motion.div
            key={index}
            className="aspect-[16/10] rounded-xl overflow-hidden relative group cursor-pointer shadow-lg"
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ type: "spring", stiffness: 150 }}
            onClick={() => setSelectedIndex(index)}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end group-hover:bg-black/60 transition">
              <div className="p-3 text-white">
                <h1 className="font-bold text-lg">Cardamom Mountains</h1>
                <p className="text-sm">
                  The Cardamom Mountains in southwest Cambodia form one of
                  Southeast Asia&apos;s largest and most biodiverse rainforests
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal Gallery */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
          >
            <motion.div
              className="bg-white rounded-xl overflow-hidden shadow-2xl max-w-4xl w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Current Image */}
              <img
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                className="w-full h-[450px] object-cover"
              />
              <div className="p-4">
                <h1 className="text-2xl font-bold">Cardamom Mountains</h1>
                <p className="text-gray-600">
                  {images[selectedIndex].alt} – The Cardamom Mountains in
                  southwest Cambodia form one of Southeast Asia&apos;s largest
                  and most biodiverse rainforests.
                </p>
              </div>

              {/* Controls */}
              <button
                onClick={prevImage}
                className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
              >
                ◀
              </button>
              <button
                onClick={nextImage}
                className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
              >
                ▶
              </button>

              {/* Close Button */}
              <button
                className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                onClick={closeGallery}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
