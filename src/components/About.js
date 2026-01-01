"use client"
import { motion } from 'framer-motion'
import { fadeUp } from './motionVariants'

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-100 dark:bg-gray-800 transition">
      <motion.div
        className="container mx-auto px-6 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">About Me</h2>
        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
          I’m a creative developer with 3+ years of experience in building responsive, user-friendly web applications...
        </p>
      </motion.div>
    </section>
  )
}
