import React from 'react';
import { motion } from 'framer-motion';
import { Code, GraduationCap } from 'lucide-react';

interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  tech: string[];
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  description?: string;
}

interface ResumeProps {
  experience: Experience[];
}

const Resume: React.FC<ResumeProps> = ({ experience }) => {
  const education: Education[] = [
    {
      id: '1',
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Technology',
      period: '2015 - 2019',
      gpa: '3.8/4.0',
      description: 'Graduated with Honors, Dean\'s List 4 semesters'
    }
  ];

  return (
    <section id="resume" className="min-h-screen py-24 bg-secondary/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Resume
            </span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            My professional journey and educational background.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Download Button */}
          <motion.div
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="/downloads/resume.pdf"
              download
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/20 transition-all"
            >
              Download PDF Resume
            </a>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-12">
            {/* Experience */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <Code size={20} className="mr-3 text-cyan-400" />
                Experience
              </h3>
              
              <div className="relative">
                <div className="absolute left-4 top-0 -bottom-10 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-600" />
                
                {experience.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="relative pl-12 pb-12 last:pb-0"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.2 }}
                  >
                    <div className="absolute left-0 top-4 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center" />
                    
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h4 className="text-xl font-bold text-primary">{item.title}</h4>
                      <span className="text-muted text-sm">{item.period}</span>
                    </div>
                    
                    <p className="text-cyan-400 mb-4">{item.company} • {item.location}</p>
                    
                    <ul className="space-y-2 mb-4">
                      {item.description.map((desc, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-cyan-400 mr-2 mt-1.5">•</span>
                          <span className="text-secondary">{desc}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded bg-cyan-500/20 text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <GraduationCap size={20} className="mr-3 text-cyan-400" />
                Education
              </h3>
              
              <div className="relative">
                <div className="absolute left-4 top-0 -bottom-10 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-600" />
                
                {education.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="relative pl-12 pb-12 last:pb-0"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.2 }}
                  >
                    <div className="absolute left-0 top-4 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center" />
                    
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h4 className="text-xl font-bold text-primary">{item.degree}</h4>
                      <span className="text-muted text-sm">{item.period}</span>
                    </div>
                    
                    <p className="text-cyan-400 mb-2">{item.institution}</p>
                    <p className="text-secondary text-sm">GPA: {item.gpa}</p>
                    {item.description && (
                      <p className="text-muted text-sm mt-1">{item.description}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;