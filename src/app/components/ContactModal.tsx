import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Linkedin, Github, Download, ArrowUpRight } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'upariya.vor@gmail.com',
    href: 'mailto:upariya.vor@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'pariya-vorawatvisarn',
    href: 'https://www.linkedin.com/in/pariya-vorawatvisarn-172165404/',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/pariya-v',
    href: 'https://github.com/pariya-v',
  },
];

export function ContactModal({ open, onClose }: ContactModalProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#0E1424]/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-lg pointer-events-auto rounded-2xl border border-[#374254]/60 shadow-2xl shadow-[#0E1424]/80"
              style={{
                background: 'linear-gradient(135deg, #111927 0%, #0E1424 60%, #111927 100%)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-[#374254]/60 hover:bg-[#374254] text-[#8A8FA3] hover:text-[#ECECEC] transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="px-8 pt-10 pb-8 md:px-10 md:pt-12 md:pb-10">
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#ECECEC] mb-3">
                    Let's Work Together
                  </h2>
                  <p className="text-[#8A8FA3] leading-relaxed">
                    I'm currently looking for opportunities as a Junior Fullstack Developer
                    and open to discussing internships, freelance work, and full-time positions.
                  </p>
                </div>

                {/* Contact cards */}
                <div className="space-y-3 mb-8">
                  {contacts.map(({ icon: Icon, label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 px-4 py-4 rounded-xl bg-[#1a2332]/60 hover:bg-[#1a2332] border border-[#374254]/40 hover:border-[#ADBBC6]/40 hover:shadow-lg hover:shadow-[#ADBBC6]/5 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-[#374254] group-hover:bg-[#ADBBC6]/20 transition-colors duration-200">
                        <Icon className="w-5 h-5 text-[#ADBBC6]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#8A8FA3] mb-0.5">{label}</p>
                        <p className="text-[#ECECEC] truncate">{value}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#374254] group-hover:text-[#ADBBC6] transition-colors duration-200 flex-shrink-0" />
                    </a>
                  ))}
                </div>

                {/* Download Resume */}
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-transparent border border-[#374254] hover:border-[#ADBBC6] text-[#ADBBC6] hover:text-[#ECECEC] rounded-xl transition-all duration-200 hover:-translate-y-0.5 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
