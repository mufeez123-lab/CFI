import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden"
    >
      {/* Decorative background shapes */}
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />

      <div className="container mx-auto relative z-10 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Text content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
              About{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                Our Panchayat
              </span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Welcome to the official website of the{" "}
              <span className="font-semibold text-blue-700">
                Sundernagar Gram Panchayat
              </span>
              ! 🌿 Our mission is to foster a vibrant and prosperous community
              where every resident has the opportunity to thrive. Located in the
              picturesque foothills of the{" "}
              <span className="italic text-purple-700">Shivalik range</span>,
              Sundernagar is a village rich in culture, natural beauty, and a
              strong sense of community.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We are committed to{" "}
              <span className="font-semibold text-indigo-600">
                improving local infrastructure
              </span>
              ,{" "}
              <span className="font-semibold text-indigo-600">
                promoting sustainable development
              </span>
              , and ensuring{" "}
              <span className="font-semibold text-indigo-600">
                transparent governance
              </span>{" "}
              for all.
            </p>
          </div>

          {/* Illustration / Image */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex justify-center md:justify-end mr-20 "
          >
      <img
  src="images/panchayath.png"
  alt="Community"
  className="w-64 md:w-80 rounded-lg transition-all duration-300 hover:shadow-[20px_20px_40px_rgba(0,0,0,0.35)]"
/>


          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
