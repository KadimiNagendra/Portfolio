import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Cloud, Award, Sparkles, BookOpen } from 'lucide-react';
import SectionTitle from './SectionTitle';
import profilePic2 from '../assets/image.png';
import resume from '../assets/VijayaNagendra_Resume.pdf';

const About: React.FC = () => {
  return (
    <section id="about" className="py-12 bg-slate-50 dark:bg-slate-900/40 relative">

      {/* Decorative background element */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        <SectionTitle title="About Me" subtitle="My Introduction" />

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-16 mt-12">
          {/* Image Wrapper */}
          <motion.div
            className="w-full lg:w-5/12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative group rounded-2xl overflow-hidden shadow-2xl aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img
                src={profilePic2}
                alt="Vijaya About"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Description Block */}
          <motion.div
            className="w-full lg:w-7/12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white flex items-center gap-2">
              Building Cloud-Native AI Applications <Sparkles size={20} className="text-blue-500" />
            </h3>

            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
              I am a Software Engineer with 2+ years of experience specializing in building enterprise cloud-native applications across the full stack and production AI solutions. I have a proven track record of moving AI proof-of-concept projects into secure, observable, and highly reliable production environments.
            </p>

            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 mb-8 leading-relaxed">
              My engineering toolbox spans Java Spring Boot and Python FastAPI backends, React and TypeScript frontends, and generative AI pipelines using Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG). This is supported by solid DevOps automation on AWS using Terraform, Docker, Kubernetes, and optimized CI/CD.
            </p>

            {/* Metrics Dashboard */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                <h4 className="text-3xl md:text-4xl font-extrabold text-blue-500 mb-1">3+</h4>
                <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">Years Experience</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                <h4 className="text-3xl md:text-4xl font-extrabold text-purple-500 mb-1">3+</h4>
                <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">Key Projects</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                <h4 className="text-3xl md:text-4xl font-extrabold text-pink-500 mb-1">2</h4>
                <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">Certifications</p>
              </div>
            </div>

            <a
              href={resume}
              download="Kadimi_Vijaya_Nagendra_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Award size={18} />
              <span>Download Full Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Feature Focus Cards */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {/* Card 1 */}
          <div className="p-8 bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-500/30 dark:hover:border-blue-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cpu size={22} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Enterprise AI & RAG</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Ingesting, parsing, chunking, and embedding documentation. Powering grounded agent responses using AWS Bedrock, LangChain, OpenSearch, FAISS, and ChromaDB.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-purple-500/30 dark:hover:border-purple-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cloud size={22} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Cloud & DevOps</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Automating secure environments on AWS using Terraform Infrastructure as Code. Deploying microservices with Docker, Kubernetes (EKS), Helm, and GitHub Actions.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-pink-500/30 dark:hover:border-pink-500/20 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield size={22} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Security & Full-Stack</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Building secure Java Spring Boot and FastAPI REST endpoints. Integrating React/TypeScript frontends with robust JWT authentication and PostgreSQL/NoSQL stores.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
