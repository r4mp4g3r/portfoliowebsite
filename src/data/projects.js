// Shown in the Projects section and used by the AI assistant.
export const projects = [
  {
    id: "jarvis",
    title: "Jarvis: a voice assistant that knows when to speak",
    description: "Seven-person project for the Advanced AI Project course. Jarvis follows a user through a web workflow, answers spoken questions about it, and decides when to speak up unprompted. I was responsible for the orchestrator.",
    tech: ["Python", "AI Agents", "Playwright", "FastAPI", "Qwen3", "faster-whisper", "Kokoro"],
    type: "Agentic AI",
    highlights: [
      "Tracks completed steps, entered values and mistakes against a workflow graph",
      "Rule-based policy decides whether to stay quiet, guide, ask or offer help",
      "In offline tests on 25,560 synthetic sessions, the policy caught 94–100% of mistakes in every workflow",
      "At a steady user pace, it interrupted without cause at most 0.05 times per session"
    ],
    // Not shown on the page. Keeps the AI assistant accurate when visitors ask for details.
    notes: "The graph-based policy was evaluated offline with a scripted actor, not with real users. The live demo used simpler site-specific rules instead. Across all user paces, precision was 0.36 to 0.57, because the policy often mistook long pauses for being stuck; raising the stall threshold from 15 to 30 seconds raised precision to 0.87 to 0.97 and lowered recall by 3 to 6 points. The voice pipeline runs locally: spoken answers started after a median of 5.4 s on an 8 GB M2 laptop and 2.3 s on an M5 Pro. Other group members built the observer, workflows and voice parts."
  },
  {
    id: "fake-news-detection",
    title: "Multi-modal Fake News Detection",
    description: "Individual project for the Text Mining course. Detects fake news posts by combining the text, how well the image matches it, and linguistic features.",
    tech: ["Python", "PyTorch", "RoBERTa", "CLIP", "Transformers", "Scikit-learn"],
    type: "NLP",
    link: "https://github.com/r4mp4g3r/TDDE16-Text-Mining",
    highlights: [
      "86.85% F1 and 85.61% accuracy on 6,892 test posts from the Fakeddit dataset",
      "8.85 percentage points better than a text-only baseline",
      "Ablation study and attention analysis to see what the model relies on"
    ]
  },
  {
    id: "when-should-an-agent-speak-up",
    title: "When Should an AI Agent Speak Up?",
    description: "Two-person position paper for the Multi-Agent System course on when a proactive AI agent should interrupt the people it works with.",
    tech: ["Multi-Agent Systems", "Human-Agent Teams", "LLM Agents"],
    type: "AI Research",
    highlights: [
      "Compares eight recent papers from planning, robotics, HCI and LLM agents",
      "Argues that the benefit of interrupting should be measured for each agent and task, not assumed",
      "Proposes a short checklist for future studies"
    ]
  },
  {
    id: "sketch-animation",
    title: "Integrating Sketch-based Animation and Realistic Colourisation with User-Driven Prompts",
    description: "Final Year Project developing an AI-powered tool that transforms sketches and textual descriptions into colorized animations.",
    tech: ["Python", "TensorFlow", "GANs", "NLP", "PyTorch"],
    type: "AI/ML",
    status: "Completed"
  },
  {
    id: "dataauto",
    title: "DataAuto",
    description: "An open-source tool for automating data analysis tasks, featuring automated EDA, visualization, ML model training, and report generation.",
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Plotly", "Streamlit"],
    type: "Data Science",
    link: "https://github.com/r4mp4g3r/dataauto",
    highlights: [
      "Automated data loading & preprocessing",
      "Interactive visualizations & dashboards",
      "ML model training & evaluation",
      "Task scheduling & automation",
      "Cloud service integrations"
    ]
  },
  {
    id: "amend",
    title: "Amend.id",
    description: "Full-stack web application with responsive design, user authentication, and database integration.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "HTML5", "CSS3", "Figma"],
    type: "Web Development",
    link: "https://home.amend.id",
    highlights: [
      "Built responsive UI from Figma designs",
      "Implemented RESTful APIs",
      "Optimized MongoDB queries"
    ]
  },
  {
    id: "traffic-simulation",
    title: "OpenGL Traffic Flow Simulation",
    description: "3D traffic simulation with realistic physics and user controls.",
    tech: ["C++", "OpenGL", "GLFW", "GLM"],
    type: "Computer Graphics",
    highlights: [
      "Vehicle movement algorithms",
      "Traffic signal system",
      "Collision detection",
      "3D environment rendering"
    ]
  }
];
