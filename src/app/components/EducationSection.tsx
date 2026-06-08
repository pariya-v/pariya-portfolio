import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';

export function EducationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24"
      id="education"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-[#ECECEC] mb-16 text-center"
        >
          Education
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Degree */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#1a2332] rounded-xl p-8 border border-[#374254]/50 hover:border-[#ADBBC6]/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#374254] rounded-lg">
                <GraduationCap className="w-6 h-6 text-[#ADBBC6]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#ECECEC] mb-2">
                  Bachelor of Science (Electronics Physics)
                </h3>
                <p className="text-[#ADBBC6] mb-1">
                  Thammasat University
                </p>
                <p className="text-[#8A8FA3]">
                  Graduated 2025
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bootcamp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#1a2332] rounded-xl p-8 border border-[#374254]/50 hover:border-[#ADBBC6]/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#374254] rounded-lg">
                <Award className="w-6 h-6 text-[#ADBBC6]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#ECECEC] mb-2">
                  Advanced Fullstack Bootcamp
                </h3>
                <p className="text-[#ADBBC6] mb-1">
                  Intensive fullstack development program
                </p>
                <p className="text-[#8A8FA3]">
                  Specialized in modern web technologies
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 bg-[#1a2332] rounded-xl p-8 border border-[#374254]/50"
        >
          <h3 className="text-xl font-semibold text-[#ADBBC6] mb-6 text-center">
            Professional Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { skill: 'Problem-solving', desc: 'Able to resolve issues in fullstack applications and system logic' },
              { skill: 'Logical thinking', desc: 'Strong analytical mindset from Electronics Physics' },
              { skill: 'Self-learning', desc: 'Continuously learning through real-world projects' },
              { skill: 'Debugging mindset', desc: 'Systematic approach to finding and fixing bugs' },
              { skill: 'Team collaboration', desc: 'Experience working in Agile teams using Git workflow' },
            ].map((item, index) => (
              <div
                key={index}
                className="p-4 bg-[#374254]/30 rounded-lg hover:bg-[#374254]/50 transition-colors duration-300"
              >
                <h4 className="text-[#ECECEC] font-semibold mb-1">
                  {item.skill}
                </h4>
                <p className="text-[#8A8FA3] text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
