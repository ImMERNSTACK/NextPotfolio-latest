'use client'

import { motion } from 'framer-motion'
import { fadeUp } from './motionVariants'
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaPython,
} from 'react-icons/fa'
import { SiNextdotjs, SiTailwindcss, SiJavascript } from 'react-icons/si'

const skills = [
  { name: 'React', icon: <FaReact className="text-sky-500" /> },
  { name: 'Next.js', icon: <SiNextdotjs className="text-gray-900 dark:text-white" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" /> },
  { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
  { name: 'Python', icon: <FaPython className="text-blue-400" /> },
  { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-blue-600" /> },
  { name: 'Git', icon: <FaGitAlt className="text-red-500" /> },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-100 dark:bg-gray-800 transition">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl font-bold mb-10 text-gray-900 dark:text-gray-100"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Tech Stack & Skills
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 place-items-center">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col items-center bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 hover:shadow-lg hover:-translate-y-1 transition transform duration-300"
            >
              <div className="text-5xl mb-3">{skill.icon}</div>
              <p className="font-semibold text-gray-700 dark:text-gray-300">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
