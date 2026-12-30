import React from 'react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
  category: string;
  color: string;
}

interface AboutProps {
  skills: Skill[];
}

const About: React.FC<AboutProps> = ({ skills }) => {
  const categories = ['frontend', 'backend', 'tools'];
  
  return (
    <section id="about" className="min-h-screen py-24 bg-secondary/50">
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
              About Me
            </span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            I'm a passionate software engineer with a keen eye for detail and a love for building elegant solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-80 h-80 mx-auto lg:mx-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 p-1">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary">
                <img
                  src="/images/profile.svg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-32 h-32 border-4 border-cyan-500 rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-4 border-purple-500 rounded-full animate-pulse delay-1000" />
          </motion.div>

          {/* Skills & Stats */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">Skills & Expertise</h3>
              <p className="text-secondary mb-6">
                I work with a variety of technologies to build robust, scalable applications.
              </p>
            </div>

            <div className="space-y-6">
              {categories.map((category) => {
                const categorySkills = skills.filter(s => s.category === category);
                return (
                  <div key={category}>
                    <h4 className="text-sm font-semibold text-muted uppercase tracking-wider mb-3">
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </h4>
                    <div className="space-y-3">
                      {categorySkills.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-secondary">{skill.name}</span>
                            <span className="text-xs text-muted">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-tertiary rounded-full h-2 overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ width: `${skill.level}%`, backgroundColor: skill.color }}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.4, duration: 1 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;