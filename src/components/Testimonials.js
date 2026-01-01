"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

async function getTestimonials() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/testimonials`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch testimonials");
  }

  return res.json();
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    getTestimonials()
      .then(setTestimonials)
      .catch(() => setError(true));
  }, []);

  if (error) {
    return (
      <p className="text-center text-red-500">
        Failed to load testimonials
      </p>
    );
  }

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12"
      >
        What Clients Say
      </motion.h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          1024: { slidesPerView: 2 },
        }}
        className="max-w-5xl mx-auto px-6"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.role}
                  </p>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                “{item.message}”
              </p>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}


// const testimonials = [
//   {
//     name: "Sarah Kim",
//     role: "Startup Founder",
//     message:
//       "Working with you was fantastic! The website was delivered fast, looked amazing, and performed perfectly.",
//     image: "/user2.jpeg",
//   },
//   {
//     name: "Michael Ortiz",
//     role: "Creative Director",
//     message:
//       "Absolutely professional. Clean code, great communication, and exceeded expectations.",
//     image: "/user1.jpeg",
//   },
//   {
//     name: "David Lee",
//     role: "E-commerce Owner",
//     message:
//       "Our sales increased after the redesign. The animations were smooth and the UX top-notch.",
//     image: "/user3.jpg",
//   },
// ];