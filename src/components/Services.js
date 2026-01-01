"use client"
import { motion } from 'framer-motion'
import { fadeUp } from './motionVariants'

const services = [
  { title: "Web Development", desc: "Building responsive, fast, and modern websites." },
  { title: "UI/UX Design", desc: "Designing intuitive interfaces for great UX." },
  { title: "SEO Optimization", desc: "Optimizing sites for better search engine visibility." }
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900 transition">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl font-bold mb-10 text-gray-900 dark:text-gray-100"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          My Services
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-800 shadow-lg rounded-lg p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-indigo-600 dark:text-indigo-400">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
