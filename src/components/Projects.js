'use client' // Required for Framer Motion

import { motion } from 'framer-motion'
import { fadeUp } from './motionVariants'

const projects = [
  {
    title: "Portfolio Website",
    desc: "A modern personal portfolio built with Next.js and Tailwind CSS.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    link: "https://your-portfolio-link.com"
  },
  {
    title: "E-Commerce App",
    desc: "An online shopping platform with React, Next.js, and Stripe integration.",
    img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437b0?w=800",
    link: "https://your-ecommerce-demo.com"
  },
  {
    title: "Dashboard UI",
    desc: "A responsive admin dashboard built with Next.js, Chart.js, and Tailwind CSS.",
    img: "https://images.unsplash.com/photo-1556155092-8707de31f9c4?w=800",
    link: "https://your-dashboard-demo.com"
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl font-bold mb-10 text-gray-900 dark:text-gray-100"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 block"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-500">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{project.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
