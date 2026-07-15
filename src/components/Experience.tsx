import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2, X } from 'lucide-react';
import SectionTitle from './SectionTitle';

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
  type: 'work' | 'education';
}

const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'work' | 'education'>('all');
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  const experiences: ExperienceItem[] = [
    {
      title: 'Cloud and AI Platform Engineer',
      company: 'CJSS Technologies Pvt Ltd',
      location: 'Hyderabad, India',
      period: 'January 2025 - Present',
      description: [
        'Designed and developed enterprise AI applications and backend services using Java, Spring Boot, Python, FastAPI, AWS Bedrock, and LangChain, exposing REST APIs consumed by React frontends.',
        'Built end-to-end Retrieval-Augmented Generation (RAG) pipelines covering document ingestion, chunking, embedding generation, semantic retrieval, reranking, and grounded response generation.',
        'Developed AI-powered assistants integrating enterprise knowledge bases with scalable cloud-native microservices on AWS.',
        'Automated infrastructure provisioning using Terraform (IaC) and implemented IAM policies, AWS Secrets Manager, and encryption for AI workloads.',
        'Built CI/CD pipelines using GitHub Actions, Jenkins, Docker, and Kubernetes, reducing deployment time by 40 percent.',
        'Implemented monitoring and observability using Amazon CloudWatch and Prometheus, and improved AI inference latency through optimized retrieval strategies and vector indexing.',
        'Worked with PostgreSQL, DynamoDB, and MongoDB across microservices, and implemented secure authentication using IAM and JWT.',
        'Applied Site Reliability Engineering (SRE) practices including incident response and root cause analysis (RCA), partnering cross-functionally to move AI proof-of-concept projects into production.'
      ],
      skills: ['AWS Bedrock', 'LangChain', 'Java', 'Spring Boot', 'Python', 'FastAPI', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'OpenSearch', 'PostgreSQL'],
      type: 'work'
    },
    {
      title: 'Software Engineer',
      company: 'DLV Software Pvt Ltd',
      location: 'Hyderabad, India',
      period: 'February 2024 - December 2024',
      description: [
        'Developed cloud-native backend applications and REST APIs using Java, Spring Boot, and Python, consumed by React-based frontend applications.',
        'Designed scalable AI microservices integrating Amazon Bedrock and Large Language Models, and built semantic search applications using embeddings and vector databases.',
        'Implemented Retrieval-Augmented Generation (RAG) pipelines using LangChain and automated deployments using Docker, Kubernetes, Terraform, and GitHub Actions.',
        'Designed secure cloud environments using IAM roles, encryption, and access policies, and integrated PostgreSQL and MongoDB databases for intelligent information retrieval.',
        'Optimized application performance through caching, indexing, and asynchronous processing, and authored operational documentation and deployment runbooks.'
      ],
      skills: ['Java', 'Spring Boot', 'Python', 'React.js', 'Amazon Bedrock', 'LangChain', 'Terraform', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB'],
      type: 'work'
    },
    {
      title: 'Associate',
      company: 'Tech Mahindra',
      location: 'Visakhapatnam, India',
      period: 'September 2023 - January 2024',
      description: [
        'Supported production applications for enterprise clients, contributing to a 30 percent improvement in application uptime and SLA compliance.',
        'Performed application troubleshooting, log analysis, and root cause investigation, improving incident management efficiency by 30 percent and reducing average resolution time by 40 percent.',
        'Coordinated with engineering teams during production incidents, reducing incident impact by 20 percent, while maintaining incident documentation across rotational shifts.'
      ],
      skills: ['Troubleshooting', 'Log Analysis', 'Root Cause Analysis (RCA)', 'Incident Management', 'Production Support'],
      type: 'work'
    },
    {
      title: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
      company: "Avanthi's St. Theressa Institute of Engineering and Technology",
      location: 'Vizianagaram, India',
      period: '2020 - 2024',
      description: [
        'Specialized in Computer Science & Engineering, with core coursework in Software Engineering, Cloud Computing, Database Management, and Data Structures & Algorithms.'
      ],
      skills: ['Software Engineering', 'Cloud Computing', 'Database Management Systems', 'Data Structures & Algorithms'],
      type: 'education'
    }
  ];

  const certifications = [
    {
      title: 'AWS Certified AI Practitioner',
      issuer: 'Amazon Web Services',
      date: 'Issued 2025',
      icon: '☁️'
    },
    {
      title: 'Oracle Certified Professional, Java SE 17 Developer',
      issuer: 'Oracle',
      date: 'Issued 2024',
      icon: '☕'
    }
  ];

  const filteredExperiences = experiences.filter(exp => {
    if (activeTab === 'all') return true;
    return exp.type === activeTab;
  });

  const openDetails = (exp: ExperienceItem) => {
    setSelectedExp(exp);
    document.body.style.overflow = 'hidden';
  };

  const closeDetails = () => {
    setSelectedExp(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="experience" className="py-12 bg-white dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-6">
        <SectionTitle title="Experience & Education" subtitle="My Professional Journey" />

        {/* Tab Filter buttons */}
        <div className="flex justify-center gap-4 mb-10 mt-6">
          {[
            { id: 'all', label: 'All Journey' },
            { id: 'work', label: 'Work Experience' },
            { id: 'education', label: 'Education' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-655 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Timeline body */}
        <div className="relative max-w-3xl mx-auto">
          {/* Main vertical line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800 transform md:translate-x-px"></div>

          {/* Timeline cards */}
          <div className="space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredExperiences.map((exp, index) => {
                const cardKey = `${exp.company}-${exp.title}`;

                return (
                  <motion.div
                    key={cardKey}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                      }`}
                  >
                    {/* Timeline dot marker */}
                    <div className="absolute left-4 md:left-1/2 top-8 w-5 h-5 rounded-full bg-blue-500 border-4 border-white dark:border-slate-900 shadow-md transform -translate-x-2 md:-translate-x-1/2 z-10"></div>

                    {/* Spacer or Card Align block */}
                    <div className="md:w-1/2"></div>

                    {/* Card content block */}
                    <div className={`md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                      }`}>
                      <div 
                        onClick={() => openDetails(exp)}
                        className="p-4 md:p-5 bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-800/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-500/20 dark:hover:border-blue-500/20 transition-all duration-300 group cursor-pointer"
                      >
                        {/* Job Header */}
                        <div className="flex flex-col mb-2.5">
                          <div className="flex items-center gap-2 mb-1 text-blue-500 dark:text-blue-400 font-bold text-xs">
                            {exp.type === 'work' ? <Briefcase size={14} /> : <GraduationCap size={15} />}
                            <span className="uppercase tracking-wider">{exp.type}</span>
                          </div>
                          <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors leading-snug">
                            {exp.title}
                          </h3>
                          <p className="text-slate-650 dark:text-slate-300 font-semibold text-xs mt-0.5">{exp.company}</p>
                        </div>

                        {/* Location & Period metadata */}
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-450 dark:text-slate-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar size={11} />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={11} />
                            {exp.location}
                          </span>
                        </div>

                        {/* View Details Trigger Link */}
                        <div className="text-[11px] font-bold text-blue-500 group-hover:text-blue-600 dark:text-blue-400 dark:group-hover:text-blue-300 flex items-center gap-1.5 mb-3 transition-colors">
                          <span>Read Achievements & Details</span>
                          <span className="transform group-hover:translate-x-1 transition-transform">➔</span>
                        </div>

                        {/* Tech stack tags preview */}
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                          {exp.skills.slice(0, 4).map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                          {exp.skills.length > 4 && (
                            <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                              +{exp.skills.length - 4} more
                            </span>
                          )}
                        </div>

                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Details Popup Modal Overlay */}
        <AnimatePresence>
          {selectedExp && (
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDetails}
            >
              <motion.div
                className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.93, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.93, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              >
                {/* Modal Header */}
                <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-blue-500 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
                      {selectedExp.type === 'work' ? <Briefcase size={14} /> : <GraduationCap size={16} />}
                      <span>{selectedExp.type} Experience</span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-slate-850 dark:text-white leading-tight">
                      {selectedExp.title}
                    </h2>
                    <p className="text-base font-bold text-slate-655 dark:text-slate-200 mt-1">{selectedExp.company}</p>
                  </div>
                  <button
                    onClick={closeDetails}
                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8">
                  {/* Location & Period */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={15} />
                      {selectedExp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={15} />
                      {selectedExp.location}
                    </span>
                  </div>

                  {/* Bullet points description list */}
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4 uppercase tracking-wider">
                      Key Responsibilities & Achievements
                    </h4>
                    <ul className="space-y-3">
                      {selectedExp.description.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-650 dark:text-slate-300 leading-relaxed font-semibold">
                          <CheckCircle2 size={16} className="text-blue-500 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack mapping */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                      Skills & Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Certifications Dashboard */}
        <div className="mt-24 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-8 text-center flex items-center justify-center gap-2">
            <Award className="text-blue-500" /> Professional Credentials & Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                className="p-6 bg-slate-50 dark:bg-slate-800/40 border border-slate-150 dark:border-slate-800/80 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-500/10 dark:hover:border-blue-500/10 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/40 text-3xl shadow-inner">
                    {cert.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-white leading-tight mb-1">{cert.title}</h4>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{cert.issuer}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{cert.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;