'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { MoonIcon, SunIcon } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  const skills = ["C", "C++", "Python", "Java", "C#", "SQL", "ASP.NET", "HTML", "CSS", "JavaScript", "TailwindCSS", "Git", "Arduino", "ConvNeXt", "ViT", "Grad-CAM", "SHAP"];
  const projects = [
    "Cloudways (Airline Ticketing System)",
    "Orchid Fashion House",
    "Cross Cinema",
    "IoT-based Healthcare System",
    "Virtual Museum",
    "Hotel Management System",
    "Introvert Bot",
    "Valley of Deterrent (Game)"
  ];

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white" : "bg-white text-gray-900"}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-opacity-80 backdrop-blur-lg shadow z-50">
        <h1 className="font-bold text-xl">Shaikh Ramisha Maliyat</h1>
        <div className="flex gap-6 items-center">
          {["Home", "About", "Academics", "Experience", "Projects", "Skills", "Languages", "Contact"].map((item) => (
            <ScrollLink key={item} to={item.toLowerCase()} smooth={true} offset={-70} duration={500} className="hover:text-blue-500 cursor-pointer">
              {item}
            </ScrollLink>
          ))}
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="text-4xl md:text-6xl font-bold">
          Hi, I’m Shaikh Ramisha Maliyat 👩‍💻
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} className="mt-4 text-lg md:text-2xl text-gray-600 dark:text-gray-300">
          Engineering Student | Aspiring Software Engineer | Tech Enthusiast
        </motion.p>
        <div className="mt-6 flex gap-4">
          <a href="/CV.pdf" download className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600">
            Download CV
          </a>
          <ScrollLink to="contact" smooth={true} offset={-70} duration={500} className="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white cursor-pointer">
            Contact Me
          </ScrollLink>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="max-w-2xl text-center">
          I am a final year CSE student at AUST with hands-on experience in software development, IoT systems, and database management. My thesis focuses on Autism Detection and Emotion Recognition for children with autism. I am passionate about coding, problem-solving, and leveraging technology to create meaningful impact.
        </p>
      </section>

      {/* Academics */}
      <section id="academics" className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-gray-100 dark:bg-gray-800">
        <h2 className="text-3xl font-bold mb-6">Academics</h2>
        <div className="max-w-xl text-center">
          <p><b>BSc in Computer Science and Engineering</b>, Ahsanullah University of Science and Technology (2021 – 2025)</p>
          <p className="mt-2">Thesis: Autism Detection and Emotion Recognition of Autistic Children</p>
          <p className="mt-2">Higher Secondary Certificate (HSC): Viqarunnisa Noon School and College, Dhaka (2020) – GPA: 5.00</p>
          <p>Secondary School Certificate (SSC): Viqarunnisa Noon School and College, Dhaka (2018) – GPA: 5.00</p>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">Experience</h2>
        <ul className="list-disc max-w-xl">
          <li>MIS & IT Intern at Transcom Electronics (May – Aug 2025): Supported software testing, web updates, and data reporting; modified SQL queries and contributed to business performance reports; assisted with invoicing tasks.</li>
          <li>Team projects across IoT, AI, and Web development including Cloudways, Orchid Fashion House, Cross Cinema, IoT Healthcare, Virtual Museum, Hotel Management System, Introvert Bot, and Valley of Deterrent.</li>
        </ul>
      </section>

      {/* Projects */}
      <section id="projects" className="min-h-screen px-6 py-20 bg-gray-100 dark:bg-gray-800">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div key={project} whileHover={{ scale: 1.05 }} className="p-6 bg-white dark:bg-gray-700 rounded-xl shadow hover:shadow-lg cursor-pointer">
              <h3 className="font-semibold mb-2">{project}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Click to learn more.</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-3 max-w-xl justify-center">
          {skills.map((skill) => (
            <span key={skill} className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full text-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section id="languages" className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-gray-100 dark:bg-gray-800">
        <h2 className="text-3xl font-bold mb-6">Languages</h2>
        <ul className="text-center">
          <li>Bangla (Native)</li>
          <li>English (Proficient)</li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <form className="flex flex-col gap-4 w-full max-w-md">
          <input type="text" placeholder="Name" className="p-3 rounded-lg border" />
          <input type="email" placeholder="Email" className="p-3 rounded-lg border" />
          <textarea placeholder="Message" rows={4} className="p-3 rounded-lg border"></textarea>
          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-200 dark:bg-gray-900 dark:text-gray-400">
        © 2025 Shaikh Ramisha Maliyat. Built with ❤️ using Next.js & Tailwind.
      </footer>
    </div>
  );
}
