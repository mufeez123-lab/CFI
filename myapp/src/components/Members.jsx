import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

const members = [
  { role: 'Sarpanch (Head)', name: 'Smt. Anjali Sharma' },
  { role: 'Up-Sarpanch (Deputy Head)', name: 'Shri Rajesh Kumar' },
  { role: 'Ward Member', name: 'Shri Vikram Singh' },
  { role: 'Ward Member', name: 'Smt. Priya Patel' },
  { role: 'Ward Member', name: 'Shri Mohan Das' },
  { role: 'Ward Member', name: 'Smt. Kavita Reddy' }
];

function Members() {
  return (
    <section id="members" className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Panchayat Members
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12">
        {members.map((member, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center hover:shadow-xl transition-all"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-blue-100 p-4 rounded-full mb-4">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
            <p className="text-blue-600 font-medium mt-2">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Members;
