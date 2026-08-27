import { FaGithub } from 'react-icons/fa';
import Hover3D from './Hover3D';
import { motion } from 'framer-motion';

const projects = [
  { 
    title: 'Enterprise GenAI Knowledge Assistant', 
    category: 'Generative AI & Enterprise Knowledge', 
    description: 'Built a governed LLM assistant with Python, FastAPI, LangChain, RAG, hybrid retrieval, reranking, OpenAI, Anthropic, and Amazon Bedrock. Added Pydantic, RBAC, PII redaction, audit logs, prompt-injection defense, LangSmith, Evidently, CloudWatch, and model evaluation checks.', 
    tags: ['Python', 'FastAPI', 'RAG', 'LangChain', 'Bedrock'] 
  },
  { 
    title: 'Customer Risk and Propensity Prediction System', 
    category: 'Machine Learning & Decisioning', 
    description: 'Developed Python, Scikit-learn, TensorFlow, pandas, NumPy, and SQL models for customer risk, churn likelihood, and product propensity. Built Snowflake and Airflow feature workflows with validation, reconciliation, batch scoring, FastAPI, Docker, MLflow, and SageMaker Model Registry practices.', 
    tags: ['Python', 'Scikit-learn', 'TensorFlow', 'Snowflake', 'Airflow'] 
  },
  {
    title: "Private GPT",
    category: "Generative AI",
    description: "A privacy-first AI assistant enabling local LLM interaction. Built with Python, FastAPI, Gradio, and Ollama to support RAG, semantic search, and document summarization entirely on your local machine without exposing sensitive data.",
    tags: ["Python", "FastAPI", "Gradio", "Ollama", "RAG"],
    github: "https://github.com/dheerajsudanagunta/Private-gpt"
  },
  {
    title: "AI-Powered Intelligent Data & Vision Analytics Platform",
    category: "Machine Learning & Vision Analytics",
    description: "A Unified Conversational System integrating data querying, ML modeling, and vision processing. Built with Streamlit, LangChain, Groq, and OpenAI, enabling users to analyze documents, databases, and images in a single dashboard.",
    tags: ["Streamlit", "LangChain", "OpenAI", "Groq", "CV"],
    github: "https://github.com/dheerajsudanagunta/AI-Powered-Intelligent-Data-Vision-Analytics-Platform"
  },
  {
    title: "Telecom Churn ML Prediction",
    category: "Machine Learning & Deployment",
    description: "An end-to-end Machine Learning application that predicts telecom customer churn based on usage and demographics. Deployed using FastAPI and Docker to provide real-time probability-based predictions via a web interface.",
    tags: ["Python", "Scikit-learn", "FastAPI", "Docker"],
    github: "https://github.com/dheerajsudanagunta/telecom_churn_ML"
  }
];

const ProjectsGrid = () => (
  <section id="projects" className="relative bg-[#0b0b0b] text-white py-32 px-6 md:px-12 overflow-hidden select-none">
    {/* Background Glows */}
    <div className="absolute top-1/4 -left-[10%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />
    <div className="absolute bottom-1/4 -right-[10%] w-[600px] h-[600px] bg-red-900/10 rounded-full blur-[160px] pointer-events-none" />

    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[11px] font-mono uppercase tracking-widest shadow-inner">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
          <span className="text-red-500 font-bold">EPISODE 05</span>
          <span className="text-white/40">|</span>
          <span>PROJECTS</span>
        </div>
        <h2 className="mt-6 text-5xl md:text-7xl font-black tracking-tighter">
          SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">WORK.</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          // Bento Box Span Logic: First card spans 2 columns on medium+ screens
          const isFeatured = index === 0;
          const colSpanClass = isFeatured ? "md:col-span-2 lg:col-span-2" : "col-span-1";

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
              className={colSpanClass}
            >
              <Hover3D className="h-full w-full">
                <article className="group relative h-full w-full p-8 md:p-10 min-h-[420px] rounded-[2rem] bg-gradient-to-b from-[#181818] to-[#0f0f0f] border border-white/5 hover:border-red-500/40 overflow-hidden flex flex-col justify-between shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-700">
                  
                  {/* Hover Ambient Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  <div className="relative z-10 flex flex-col h-full justify-between" style={{ transformStyle: 'preserve-3d' }}>
                    
                    {/* Header */}
                    <div className="flex items-start justify-between mb-12" style={{ transform: 'translateZ(40px)' }}>
                      <span className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-[0.2em] bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20 inline-block w-fit">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-5">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-red-500 transition-colors relative z-20 pointer-events-auto flex items-center">
                            <FaGithub size={24} />
                          </a>
                        )}
                        <span className="text-white/10 font-black text-3xl md:text-4xl tracking-tighter">0{index + 1}</span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="mt-auto" style={{ transform: 'translateZ(60px)' }}>
                      <h3 className={`font-black tracking-tight text-white group-hover:text-red-500 transition-colors duration-500 mb-6 ${isFeatured ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>
                        {project.title}
                      </h3>
                      <p className={`text-white/60 font-light leading-relaxed ${isFeatured ? 'text-lg md:max-w-xl' : 'text-sm'}`}>
                        {project.description}
                      </p>
                    </div>

                    {/* Footer Tags */}
                    <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-white/5" style={{ transform: 'translateZ(30px)' }}>
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1.5 rounded bg-black/50 border border-white/10 text-[10px] font-mono text-white/60 tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </article>
              </Hover3D>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProjectsGrid;
