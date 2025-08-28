import React from 'react';
import { motion } from 'framer-motion';

const newsPosts = [
  {
    title: 'New Water Conservation Project Launched',
    content: 'The Gram Panchayat of Sundernagar is proud to announce the commencement of the "Jal Sanrakshan Abhiyan" (Water Conservation Mission). This initiative aims to rejuvenate the village\'s ponds and wells, and promote rainwater harvesting. Community volunteers are invited to participate in the upcoming clean-up drive on [Date].'
  },
  {
    title: 'Health Check-up Camp for Senior Citizens',
    content: 'We\'re organizing a free health check-up camp for all senior citizens of Sundernagar. The camp will be held at the Panchayat office on [Date], from [Time]. Medical professionals will be available for general check-ups, blood pressure, and sugar level monitoring.'
  }
];

function News() {
  return (
    <section id="news" className="py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">News & Updates</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {newsPosts.map((post, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{post.title}</h3>
            <p className="text-gray-600">{post.content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default News;