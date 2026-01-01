"use client";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white shadow z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Image
           src="/amanlogo.jpg"
           alt="AmanTech Logo"
           width={60}
           height={30}
           priority
        />
        <div className="hidden md:flex space-x-6">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              {item}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-md">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block px-6 py-2 text-gray-700 hover:text-blue-600"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}