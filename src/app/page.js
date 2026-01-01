import Image from "next/image";
import styles from "./page.module.css";
import "swiper/css";
import "swiper/css/pagination";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import VisitorChat from "@/components/VisitorChat";

export default function Home() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Services/>
    <Projects/>
    <Skills />
    <Contact/>
    <Testimonials/>
    <VisitorChat/>
    <Footer/>
    </>
  );
}
