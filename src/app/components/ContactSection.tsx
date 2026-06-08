import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';

export function ContactSection() {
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

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: 'upariya.vor@gmail.com',
      href: 'mailto:upariya.vor@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '081-772-9559',
      href: 'tel:+66817729559'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'pariya-v',
      href: 'https://github.com/pariya-v'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'pariya-vorawatvisarn',
      href: 'https://www.linkedin.com/in/pariya-vorawatvisarn-172165404/'
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24 bg-[#0E1424]"
      id="contact"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-[#ECECEC] mb-4 text-center"
        >
          Let's Connect
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#8A8FA3] text-center mb-12 max-w-2xl mx-auto"
        >
          I'm open to new opportunities and collaborations. Feel free to reach out!
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-4 p-6 bg-[#1a2332] rounded-xl border border-[#374254]/50 hover:border-[#ADBBC6]/50 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="p-3 bg-[#374254] group-hover:bg-[#ADBBC6] rounded-lg transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#ECECEC] group-hover:text-[#0E1424] transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <p className="text-[#8A8FA3] text-sm mb-1">
                    {item.label}
                  </p>
                  <p className="text-[#ECECEC] font-medium">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-[#374254]/50 text-center"
        >
          <p className="text-[#8A8FA3]">
            © 2026 Pariya Vorawatvisarn. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
