import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Code2, ChevronDown } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  tech: string;
  role: string;
  keyContributions: string[];
  challenges: string[];
  outcome: string[];
  status: string;
  github?: { frontend?: string; backend?: string; single?: string };
  liveDemo?: string;
}

const projectsData: Project[] = [
  {
    name: 'iReadU – E-book Marketplace',
    description: 'ระบบ Marketplace สำหรับซื้อขายหนังสืออิเล็กทรอนิกส์ พร้อมระบบชำระเงินและคลังหนังสือดิจิทัล',
    tech: 'Next.js • NestJS • PostgreSQL • Prisma • NextAuth • Stripe • Cloudinary',
    role: 'Fullstack Developer (Solo Project)',
    keyContributions: [
      'พัฒนา RESTful APIs สำหรับระบบหนังสือ ตะกร้าสินค้า คำสั่งซื้อ และการชำระเงิน',
      'พัฒนาระบบ Authentication และ Role-Based Access Control สำหรับ Customer, Seller และ Admin',
      'รองรับการชำระเงินทั้งแบบโอนเงินพร้อมอัปโหลดสลิป และ Stripe Checkout',
      'พัฒนาระบบ Digital Library ที่อนุญาตให้เข้าถึงหนังสือหลังยืนยันการชำระเงิน',
      'เชื่อมต่อ Frontend และ Backend พร้อมจัดการข้อมูลแบบ End-to-End',
    ],
    challenges: [
      'ออกแบบ Workflow การสั่งซื้อ ชำระเงิน และยืนยันการชำระเงิน',
      'จัดการสิทธิ์การเข้าถึงเนื้อหาดิจิทัลตามสถานะการซื้อ',
      'ออกแบบฐานข้อมูลและความสัมพันธ์ระหว่าง Book, Order, Payment และ Library',
    ],
    outcome: [
      'พัฒนาระบบ Marketplace ที่รองรับกระบวนการซื้อหนังสือดิจิทัลครบวงจร',
      'ได้เรียนรู้การออกแบบระบบ Full-Stack ตั้งแต่ Database, Backend API จนถึง Frontend Deployment',
    ],
    status: 'Deployed & Continuously Improving',
    github: {
      frontend: 'https://github.com/pariya-v/Project-iReadU-frontend',
      backend: 'https://github.com/pariya-v/Project-iReadU-backend',
    },
    liveDemo: 'https://project-i-read-u-frontend.vercel.app/',
  },
  {
    name: 'iSchool – School Management System',
    description: 'ระบบจัดการโรงเรียน พร้อมระบบเชื่อมผู้ปกครองและนักเรียน',
    tech: 'Next.js, NestJS, PostgreSQL, Prisma',
    role: 'Fullstack Developer (Team Project)',
    keyContributions: [
      'พัฒนา RESTful APIs สำหรับจัดการข้อมูลนักเรียน ผู้ปกครอง ห้องเรียน และข้อมูลทางการศึกษา',
      'พัฒนาระบบ Authentication และ Role-Based Access Control (RBAC) สำหรับ Admin, Teacher และ Parent',
      'ออกแบบและพัฒนาระบบเชิญผู้ปกครองแบบ Token-Based Registration',
      'พัฒนาระบบจับคู่ข้อมูลผู้ปกครองและนักเรียนอัตโนมัติ (Parent–Student Matching)',
      'ออกแบบและจัดการความสัมพันธ์ของฐานข้อมูลด้วย PostgreSQL และ Prisma ORM',
    ],
    challenges: [
      'ออกแบบระบบเชิญผู้ปกครองที่ปลอดภัยและป้องกันการใช้งาน Token ซ้ำ',
      'จัดการความสัมพันธ์ของข้อมูลระหว่างนักเรียน ผู้ปกครอง ห้องเรียน และระดับชั้น',
      'ออกแบบระบบกำหนดสิทธิ์การเข้าถึงข้อมูลสำหรับผู้ใช้งานหลายบทบาท',
    ],
    outcome: [
      'รวมการจัดการข้อมูลนักเรียน ผู้ปกครอง ครู และห้องเรียนไว้ในระบบเดียว',
      'ลดขั้นตอนการลงทะเบียนผู้ปกครองด้วยระบบเชิญอัตโนมัติ',
      'เพิ่มความถูกต้องของข้อมูลผ่านการออกแบบฐานข้อมูลเชิงสัมพันธ์และระบบจับคู่ข้อมูลอัตโนมัติ',
    ],
    status: 'Deployed & Continuously Improving',
    github: {
      frontend: 'https://github.com/pariya-v/iSchool-Frontend',
      backend: 'https://github.com/pariya-v/iSchool-Backend',
    },
    liveDemo: 'https://i-school-frontend-omega.vercel.app/',
  },
];

function GithubDropdown({ github }: { github: NonNullable<Project['github']> }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (github.single) {
    return (
      <a
        href={github.single}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2 bg-[#374254] hover:bg-[#ADBBC6] text-[#ECECEC] hover:text-[#0E1424] rounded-lg transition-all duration-300 hover:-translate-y-0.5"
      >
        <Github className="w-4 h-4" />
        GitHub
      </a>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-5 py-2 bg-[#374254] hover:bg-[#ADBBC6] text-[#ECECEC] hover:text-[#0E1424] rounded-lg transition-all duration-300 hover:-translate-y-0.5"
      >
        <Github className="w-4 h-4" />
        GitHub
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute bottom-full mb-2 left-0 bg-[#1a2332] border border-[#374254] rounded-lg overflow-hidden shadow-xl z-10 min-w-[180px]">
          {github.frontend && (
            <a
              href={github.frontend}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 text-[#ECECEC] hover:bg-[#374254] transition-colors duration-200 text-sm"
              onClick={() => setOpen(false)}
            >
              <ExternalLink className="w-3 h-3 text-[#ADBBC6]" />
              Frontend Repository
            </a>
          )}
          {github.backend && (
            <a
              href={github.backend}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 text-[#ECECEC] hover:bg-[#374254] transition-colors duration-200 text-sm border-t border-[#374254]/50"
              onClick={() => setOpen(false)}
            >
              <ExternalLink className="w-3 h-3 text-[#ADBBC6]" />
              Backend Repository
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24 bg-[#0E1424]"
      id="projects"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-[#ECECEC] mb-16 text-center"
        >
          Featured Projects
        </motion.h2>

        <div className="space-y-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#1a2332] rounded-2xl p-8 md:p-10 border border-[#374254]/50 hover:border-[#ADBBC6]/50 transition-all duration-300 hover:-translate-y-2 shadow-lg hover:shadow-[#ADBBC6]/10"
            >
              {/* Project Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#ECECEC] mb-3">
                    {project.name}
                  </h3>
                  <p className="text-[#ADBBC6] text-lg mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.split(/[,•]/).map((tech) => tech.trim()).filter(Boolean).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#374254] text-[#ECECEC] rounded-md text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-[#8A8FA3] italic">{project.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Key Contributions */}
                <div>
                  <h4 className="text-lg font-semibold text-[#ADBBC6] mb-3 flex items-center gap-2">
                    <Code2 className="w-5 h-5" />
                    Key Contributions
                  </h4>
                  <ul className="space-y-2">
                    {project.keyContributions.map((contribution, i) => (
                      <li key={i} className="text-[#ECECEC] pl-4 border-l-2 border-[#374254] text-sm leading-relaxed">
                        {contribution}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenges & Outcome */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-[#ADBBC6] mb-3">
                      Challenges
                    </h4>
                    <ul className="space-y-2">
                      {project.challenges.map((challenge, i) => (
                        <li key={i} className="text-[#8A8FA3] pl-4 border-l-2 border-[#374254] text-sm leading-relaxed">
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-[#ADBBC6] mb-3">
                      Outcome
                    </h4>
                    <ul className="space-y-2">
                      {project.outcome.map((result, i) => (
                        <li key={i} className="text-[#ECECEC] pl-4 border-l-2 border-[#ADBBC6] text-sm leading-relaxed">
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Status + Buttons */}
              <div className="mt-8 pt-6 border-t border-[#374254]/50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <p className="text-[#8A8FA3] italic">
                    Status: {project.status}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    {project.github && <GithubDropdown github={project.github} />}
                    {!project.github && (
                      <button className="inline-flex items-center gap-2 px-5 py-2 bg-[#374254] hover:bg-[#ADBBC6] text-[#ECECEC] hover:text-[#0E1424] rounded-lg transition-all duration-300 hover:-translate-y-0.5">
                        <Github className="w-4 h-4" />
                        GitHub
                      </button>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2 bg-transparent border border-[#374254] hover:border-[#ADBBC6] text-[#ADBBC6] hover:text-[#ECECEC] rounded-lg transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
