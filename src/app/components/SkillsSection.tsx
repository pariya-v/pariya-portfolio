import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillsData: SkillCategory[] = [
  {
    title: 'Programming',
    skills: ['TypeScript', 'JavaScript', 'SQL']
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'HTML, CSS', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'NestJS', 'RESTful API', 'JWT Authentication', 'bcrypt']
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'MongoDB', 'Prisma']
  },
  {
    title: 'Tools',
    skills: ['Git, GitHub', 'Postman', 'Docker (basic)', 'VS Code', 'Figma']
  },
  {
    title: 'Framework / Methodology',
    skills: ['MVC Architecture', 'RESTful API design', 'Agile (basic)', 'CI/CD (basic)']
  }
];

export function SkillsSection() {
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
      id="skills"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-[#ECECEC] mb-16 text-center"
        >
          Technical Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-[#1a2332] rounded-xl p-6 border border-[#374254]/50 hover:border-[#ADBBC6]/50 transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-[#ADBBC6] mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-[#374254] text-[#ECECEC] rounded-md text-sm hover:bg-[#8A8FA3] transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
