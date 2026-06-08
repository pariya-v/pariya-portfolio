import { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import profileImage from '../../imports/up.jpg';
import { ContactModal } from './ContactModal';

export function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
          >
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0"
            >
              <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-2xl bg-gradient-to-br from-[#374254] to-[#0E1424] p-1">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Pariya Vorawatvisarn"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#ECECEC] mb-3">
                  Pariya Vorawatvisarn
                </h1>
                <h2 className="text-2xl md:text-3xl text-[#ADBBC6] mb-6">
                  Junior Fullstack Developer
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[#8A8FA3] text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
              >
                Junior Fullstack Developer with a background in Electronics Physics, bringing strong
                analytical thinking and problem-solving skills into software development. Experienced
                in building web applications using React, Next.js, and NestJS, with a solid foundation
                in RESTful APIs, authentication, and database design. Passionate about writing clean,
                maintainable code and continuously improving development skills.
              </motion.p>

              {/* CTA Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-4 justify-center lg:justify-start"
              >
                <a
                  href="https://github.com/pariya-v"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#374254] hover:bg-[#ADBBC6] text-[#ECECEC] hover:text-[#0E1424] rounded-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/pariya-vorawatvisarn-172165404/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#374254] hover:bg-[#ADBBC6] text-[#ECECEC] hover:text-[#0E1424] rounded-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#374254] hover:bg-[#ADBBC6] text-[#ECECEC] hover:text-[#0E1424] rounded-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <Mail className="w-5 h-5" />
                  Contact
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
