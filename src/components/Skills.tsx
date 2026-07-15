import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Brain, Terminal, Cloud, Database, Cpu, Wrench } from 'lucide-react';
import SectionTitle from './SectionTitle';

interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  percentage: number;
  category: string;
}

const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const skillsData: Skill[] = [
    // Gen AI
    { name: 'Generative AI', level: 'Expert', percentage: 95, category: 'ai' },
    { name: 'RAG Architecture', level: 'Expert', percentage: 95, category: 'ai' },
    { name: 'LangChain & LangGraph', level: 'Expert', percentage: 92, category: 'ai' },
    { name: 'Amazon Bedrock', level: 'Expert', percentage: 94, category: 'ai' },
    { name: 'Vector Databases (FAISS/Chroma)', level: 'Expert', percentage: 90, category: 'ai' },
    { name: 'Semantic Search & OpenSearch', level: 'Advanced', percentage: 88, category: 'ai' },
    { name: 'Embedding Models', level: 'Expert', percentage: 93, category: 'ai' },
    { name: 'Prompt Engineering & Agents', level: 'Expert', percentage: 95, category: 'ai' },

    // Backend
    { name: 'Java', level: 'Expert', percentage: 95, category: 'backend' },
    { name: 'Spring Boot', level: 'Expert', percentage: 95, category: 'backend' },
    { name: 'Python', level: 'Expert', percentage: 92, category: 'backend' },
    { name: 'FastAPI', level: 'Expert', percentage: 92, category: 'backend' },
    { name: 'REST API Design', level: 'Expert', percentage: 94, category: 'backend' },
    { name: 'Microservices Architecture', level: 'Expert', percentage: 95, category: 'backend' },
    { name: 'JWT & OAuth 2.0', level: 'Advanced', percentage: 86, category: 'backend' },
    { name: 'Node.js & Flask', level: 'Proficient', percentage: 74, category: 'backend' },

    // Cloud / DevOps
    { name: 'Amazon Web Services (AWS)', level: 'Expert', percentage: 95, category: 'cloud' },
    { name: 'Terraform (IaC)', level: 'Expert', percentage: 93, category: 'cloud' },
    { name: 'Docker & Kubernetes', level: 'Advanced', percentage: 88, category: 'cloud' },
    { name: 'CI/CD (GitHub Actions/Jenkins)', level: 'Expert', percentage: 94, category: 'cloud' },
    { name: 'EKS, ECS, Lambda, EC2', level: 'Expert', percentage: 95, category: 'cloud' },
    { name: 'Amazon CloudWatch & Prometheus', level: 'Advanced', percentage: 86, category: 'cloud' },
    { name: 'AWS IAM & Security Policies', level: 'Expert', percentage: 92, category: 'cloud' },
    { name: 'Helm & Kubernetes Manifests', level: 'Proficient', percentage: 75, category: 'cloud' },

    // Frontend & DBs
    { name: 'React.js', level: 'Advanced', percentage: 88, category: 'frontend' },
    { name: 'TypeScript & JavaScript', level: 'Advanced', percentage: 88, category: 'frontend' },
    { name: 'PostgreSQL', level: 'Expert', percentage: 92, category: 'frontend' },
    { name: 'MongoDB', level: 'Advanced', percentage: 86, category: 'frontend' },
    { name: 'DynamoDB', level: 'Advanced', percentage: 88, category: 'frontend' },
    { name: 'Angular', level: 'Proficient', percentage: 70, category: 'frontend' },
    { name: 'SQL & Database Indexing', level: 'Expert', percentage: 93, category: 'frontend' },
    { name: 'HTML5 & Vanilla CSS', level: 'Advanced', percentage: 85, category: 'frontend' }
  ];

  const filteredSkills = skillsData.filter(skill =>
    skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    skill.level.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [
    { 
      id: 'ai', 
      name: 'Generative AI & RAG', 
      icon: <Brain className="text-blue-500" size={22} />, 
      desc: 'Building semantic pipelines & AI Agents',
      gradient: 'from-blue-500 to-indigo-500',
      badge: 'bg-blue-500/10 text-blue-650 dark:text-blue-400'
    },
    { 
      id: 'backend', 
      name: 'Backend & APIs', 
      icon: <Terminal className="text-purple-500" size={22} />, 
      desc: 'Robust Spring Boot & FastAPI services',
      gradient: 'from-purple-500 to-violet-500',
      badge: 'bg-purple-500/10 text-purple-650 dark:text-purple-400'
    },
    { 
      id: 'cloud', 
      name: 'Cloud & DevOps IaC', 
      icon: <Cloud className="text-pink-500" size={22} />, 
      desc: 'AWS provisioning & automated pipelines',
      gradient: 'from-pink-500 to-rose-500',
      badge: 'bg-pink-500/10 text-pink-650 dark:text-pink-400'
    },
    { 
      id: 'frontend', 
      name: 'Frontend & Data Stores', 
      icon: <Database className="text-emerald-500" size={22} />, 
      desc: 'React apps and relational/NoSQL DBs',
      gradient: 'from-emerald-500 to-teal-500',
      badge: 'bg-emerald-500/10 text-emerald-650 dark:text-emerald-400'
    }
  ];

  return (
    <section id="skills" className="py-12 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="container mx-auto px-6">
        <SectionTitle title="Skills & Competencies" subtitle="My Technical Level" />

        {/* Search Input block */}
        <div className="max-w-md mx-auto mb-10 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search skills (e.g. LangChain, AWS, Java...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-slate-850 dark:text-white shadow-sm transition-all duration-300"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 inset-y-0 text-slate-400 dark:text-slate-500 hover:text-slate-655 text-sm"
            >
              Clear
            </button>
          )}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {categories.map((cat) => {
            const catSkills = filteredSkills.filter(s => s.category === cat.id);

            return (
              <motion.div
                key={cat.id}
                className="p-6 md:p-8 bg-white dark:bg-slate-800/60 border border-slate-150 dark:border-slate-800/80 rounded-3xl shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700/80 transition-all duration-300 flex flex-col justify-between"
                layout
                whileHover={{ y: -4 }}
              >
                <div>
                  <div className="flex items-start gap-4 mb-8">
                    <div className="p-3 bg-slate-100/80 dark:bg-slate-900/80 rounded-2xl shadow-inner">
                      {cat.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-850 dark:text-white">{cat.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{cat.desc}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence>
                      {catSkills.length > 0 ? (
                        catSkills.map((skill) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 hover:border-slate-205 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-900/60 transition-all duration-200 group shadow-sm flex flex-col gap-2.5"
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className="text-xs md:text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors leading-tight">
                                {skill.name}
                              </span>
                              <span className={`text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-md ${cat.badge}`}>
                                {skill.level}
                              </span>
                            </div>
                            
                            {/* Interactive progress bar */}
                            <div className="w-full h-1 bg-slate-250/60 dark:bg-slate-800 rounded-full overflow-hidden">
                              <motion.div 
                                className={`h-full rounded-full bg-gradient-to-r ${cat.gradient}`}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.percentage}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                              />
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="col-span-2 py-6 text-center text-sm text-slate-400 dark:text-slate-500">
                          No matching skills in this category
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Ecosystem Footer Badge Block */}
        <motion.div
          className="mt-16 p-8 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 dark:from-blue-500/10 dark:via-purple-500/10 dark:to-pink-500/10 border border-slate-200/50 dark:border-slate-850 rounded-2xl shadow-sm text-center animate-fade-in"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center justify-center gap-2">
            <Wrench className="text-blue-500" size={20} /> Other Tools & Ecosystem Integrations
          </h3>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Git', 'CI/CD', 'Microservices', 'RESTful APIs', 'Maven', 'Gradle', 'NoSQL', 'MongoDB', 
              'Agile', 'Scrum', 'Linux', 'Streamlit', 'Agentic AI', 'RAG', 'Vector DBs', 'OpenAI API', 
              'LangChain', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Jenkins', 'Terraform', 'Prometheus',
              'CloudWatch', 'OpenSearch', 'FAISS', 'ChromaDB', 'Python', 'FastAPI', 'Spring Boot'
            ].map((skill, index) => (
              <span
                key={index}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-805 text-slate-650 dark:text-slate-300 border border-slate-150 dark:border-slate-800 shadow-sm hover:border-blue-500/30 dark:hover:border-blue-500/30 hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;