import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../data/mock';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Senaste projekt</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ett urval av webbplatser, e-handel och AI-tjänster vi har byggt
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group block h-full rounded-xl border border-slate-700 bg-slate-800/60 p-6 hover:border-blue-500 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 rounded-full px-3 py-1 mb-4">
                {project.category}
              </span>
              <h3 className="text-2xl font-semibold mb-2 flex items-center gap-2">
                {project.name}
                <ExternalLink className="h-5 w-5 text-gray-500 group-hover:text-blue-400 transition-colors" />
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">{project.description}</p>
              <span className="text-sm font-medium text-blue-400 group-hover:underline">
                {project.domain}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
