import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1606326607191-3e2d84e9d2b2?auto=format&fit=crop&w=600&q=80',
    title: 'Village Festival',
  },
  {
    src: 'https://images.unsplash.com/photo-1581578017420-80a9d30edc47?auto=format&fit=crop&w=600&q=80',
    title: 'New Community Center',
  },
  {
    src: 'https://images.unsplash.com/photo-1600880292089-90e24b9a3a03?auto=format&fit=crop&w=600&q=80',
    title: 'Local School Program',
  },
  {
    src: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=600&q=80',
    title: 'Scenic Village Landscape',
  },
];

function Gallery() {
  return (
    <section id="gallery" className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Panchayath Photo Gallery
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-12">
        {galleryImages.map((image, index) => (
          <motion.div
            key={index}
            className="rounded-lg overflow-hidden shadow-md bg-white"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-2 text-center text-gray-700 font-medium">
              {image.title}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
