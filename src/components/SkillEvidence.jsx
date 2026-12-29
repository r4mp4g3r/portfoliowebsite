'use client';

import { motion } from 'framer-motion';

const skills = [
  {
    name: "Agentic AI",
    color: "#3B82F6",
    evidence: [
      "Built workflows at Zavior that automate multi-step user tasks and internal processes",
      "Built the orchestrator for Jarvis, a voice assistant that decides when to speak up"
    ],
    tools: "Agentic Workflows, RAG, Claude MCP, Prompt Engineering"
  },
  {
    name: "NLP & Machine Learning",
    color: "#8B5CF6",
    evidence: [
      "Trained a fake news detector on text and images that reached 86.85% F1",
      "Teaching assistant for Machine Learning at Linköping University"
    ],
    tools: "PyTorch, Transformers, Scikit-learn, R"
  },
  {
    name: "Computer Vision",
    color: "#10B981",
    evidence: [
      "Improved image recognition by 20% at Panasonic R&D and deployed it on edge devices at a client site",
      "Raised cattle detection accuracy by 15% at Innova8s"
    ],
    tools: "TensorFlow, OpenCV, YOLO"
  },
  {
    name: "Full Stack Development",
    color: "#F59E0B",
    evidence: [
      "Led Outby's printer integration, so receipts print automatically",
      "Built Outby's admin tooling with a Django API and React"
    ],
    tools: "React, React Native, Node.js, Django, MongoDB"
  },
  {
    name: "Compilers & Systems",
    color: "#EC4899",
    evidence: [
      "Cut compilation time by 15% in M-Labs' NAC3 Python compiler",
      "Worked on ARTIQ, an open-source control system for quantum physics experiments"
    ],
    tools: "Rust, Python, C++, NixOS"
  },
  {
    name: "Data Science",
    color: "#06B6D4",
    evidence: [
      "Created DataAuto, an open-source tool that automates data analysis, model training and reports"
    ],
    tools: "Pandas, Matplotlib, Plotly, Streamlit"
  }
];

const SkillEvidence = () => (
  <section id="skills" className="scroll-mt-10 py-12 bg-gray-900/30">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-4 text-center">Skills in Practice</h2>
        <p className="text-gray-400 text-center mb-12">What I&apos;ve built with each skill</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-800/50 p-6 rounded-lg border-t-2 flex flex-col"
              style={{ borderColor: skill.color }}
            >
              <h3 className="text-xl font-bold mb-4">{skill.name}</h3>
              <ul className="space-y-3 mb-6 text-gray-300">
                {skill.evidence.map((item) => (
                  <li key={item} className="flex items-start">
                    <span
                      className="w-2 h-2 rounded-full mr-3 mt-2 flex-shrink-0"
                      style={{ backgroundColor: skill.color }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-400 mt-auto">{skill.tools}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default SkillEvidence;
