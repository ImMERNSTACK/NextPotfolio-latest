"use client"
import { motion } from "framer-motion"
import { fadeUp } from "./motionVariants"

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-white text-center px-4 overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/14471387_1920_1080_30fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Hi, I'm Aman Bharti
        </h1>
        <p className="text-lg md:text-xl mb-6">
          A Front-End Developer passionate about crafting modern web experiences.
        </p>
        <a
          href="#contact"
          className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Hire Me
        </a>
      </motion.div>
    </section>
  )
}
