import React, { useState, useEffect } from 'react';
import { Github as GitHub, Linkedin, Mail, FileText, ArrowDown, Award, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import profilePic from '../assets/image of nag.png';
import resume from '../assets/VijayaNagendra_Resume.pdf';

const Hero: React.FC = () => {
  const roles = [
    'Cloud & AI Platform Engineer',
    'Full Stack Software Engineer',
    'DevOps & CI/CD Specialist',
    'Enterprise AI & RAG Builder'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeRole = roles[currentRoleIndex];
    let timer: number;

    if (isDeleting) {
      timer = window.setTimeout(() => {
        setCurrentText(activeRole.substring(0, currentText.length - 1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      timer = window.setTimeout(() => {
        setCurrentText(activeRole.substring(0, currentText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeRole) {
      timer = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(250);
    }

    return () => window.clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
      
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl -z-10 animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl -z-10 animate-float pointer-events-none" style={{ animationDelay: '3s' }} />

      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Main Info Block */}
          <motion.div
            className="lg:w-7/12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Greeting Tag */}
            <div className="mb-4">
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold tracking-wide shadow-md shadow-blue-500/20 hover:scale-105 transition-all duration-300 cursor-default"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                <Cpu size={14} className="animate-spin" style={{ animationDuration: '3s' }} />
                Welcome to my Portfolio
              </motion.span>
            </div>

            {/* Name */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-slate-800 dark:text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 font-extrabold">Kadimi Vijaya Nagendra</span>
            </motion.h1>

            {/* Typing Role Animation */}
            <div className="h-10 md:h-12 flex items-center mb-6">
              <span className="text-xl md:text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-200">
                I build and secure{' '}
                <span className="text-blue-500 dark:text-blue-400 border-r-2 border-blue-500 dark:border-blue-400 pr-1 animate-pulse">
                  {currentText}
                </span>
              </span>
            </div>

            {/* Executive Bio Summary */}
            <motion.p
              className="text-base md:text-lg mb-8 text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Software Engineer with 3+ years of experience designing enterprise cloud-native applications 
              and production AI solutions. Specialized in building Java Spring Boot & FastAPI backends, 
              scalable RAG pipelines, and automated AWS/Kubernetes DevOps workflows.
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              className="flex flex-wrap gap-4 items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium shadow-lg shadow-blue-500/20 dark:shadow-blue-500/10 hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                Let's Connect
              </a>

              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 bg-white/40 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 group cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </a>
            </motion.div>

            {/* Social Connects */}
            <motion.div
              className="flex gap-4 mt-8 items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {[
                { icon: <GitHub size={20} />, href: "https://github.com/Vijayanagendrakadimi", color: "hover:bg-slate-900 hover:text-white" },
                { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/vijaya-nagendra-kadimi-46976926b/", color: "hover:bg-[#0A66C2] hover:text-white" },
                { icon: <Mail size={20} />, href: "mailto:nagendrachowdary397@gmail.com", color: "hover:bg-red-500 hover:text-white" },
                { icon: <FileText size={20} />, href: resume, Download: true, color: "hover:bg-emerald-600 hover:text-white" }
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  download={item.Download ? "Kadimi_Vijaya_Nagendra_Resume.pdf" : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 ${item.color} bg-white/20 dark:bg-slate-800/20 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-transparent hover:shadow-md`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>

            {/* Certifications Quick View */}
            <motion.div
              className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 flex items-center gap-1.5">
                <Award size={14} className="text-blue-500" /> Professional Credentials
              </h4>
              <div className="flex flex-wrap gap-4">
                {/* AWS Badge */}
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-800/30 backdrop-blur-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors group cursor-default">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 font-bold text-xs">
                    AWS
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">AWS Certified AI Practitioner</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Credential ID: 2025</p>
                  </div>
                </div>

                {/* Java Badge */}
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-800/30 backdrop-blur-sm hover:border-red-400 dark:hover:border-red-500 transition-colors group cursor-default">
                  <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950/40 flex items-center justify-center text-red-500 font-bold text-xs">
                    Java
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">Oracle Certified Java SE 17 Developer</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Credential ID: 2024</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Profile Image with Glowing Border */}
          <motion.div
            className="lg:w-4/12 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="relative">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 opacity-60 blur-lg animate-gradient bg-[length:200%_auto] -z-10" />
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-white dark:border-slate-800 shadow-2xl aspect-square w-64 md:w-80 hover:scale-[1.03] transition-all duration-500 group">
                <img
                  src={profilePic}
                  alt="Kadimi Vijaya Nagendra"
                  className="w-full h-full object-cover scale-102 group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-xs text-white/90 font-medium flex items-center gap-1">
                    <ShieldCheck size={12} className="text-green-400" /> Verified AI/DevOps Profile
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;