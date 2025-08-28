import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

function Contact() {
  return (
    <section id="contact" className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Contact Us
      </h2>

      <div className="max-w-6xl mx-auto bg-white p-10 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left - Office Info */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-blue-600 mb-3">Our Office</h3>
            <p className="text-gray-600 leading-relaxed">
              Gram Panchayat Office <br />
              Village Sundernagar <br />
              District [Your District], State [Your State] <br />
              Pin Code [Your Pin Code]
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-blue-600 mb-3">Get in Touch</h3>
            <p className="text-gray-600 mb-2">📧 contact@mahammadmufeez.in</p>
            <p className="text-gray-600">📞 +91-6362514956</p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-blue-600 mb-3">Follow Us</h3>
            <div className="flex space-x-5">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <FaFacebook size={34} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="text-gray-600 hover:text-blue-400 transition-colors"
              >
                <FaTwitter size={34} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="text-gray-600 hover:text-pink-500 transition-colors"
              >
                <FaInstagram size={34} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Right - Contact Form */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-blue-600 mb-6">
            Send Us a Message
          </h3>
          <form className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 p-3"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 p-3"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                rows="4"
                className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 p-3"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition-all"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
