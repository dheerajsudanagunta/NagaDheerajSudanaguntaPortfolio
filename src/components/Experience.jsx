import React from 'react';
import Hover3D from './Hover3D';
import ThreeDIcon from './ThreeDIcon';
import { FaRobot, FaLaptopCode, FaMicroscope, FaCogs, FaNetworkWired } from 'react-icons/fa';

const experience = [
  {
    role: 'AI Platform Engineer',
    company: 'CHS Inc via Vizcloud',
    period: 'Jul 2025 - Present',
    location: 'Dallas, TX',
    icon: FaRobot,
    bullets: [
      'Owned the enterprise AI platform with Python, FastAPI, SageMaker Model Registry, MLflow, and CI/CD for ML, supporting 3.1 million monthly inference calls across CHS agriculture, grain, energy, and business workflows.',
      'Engineered AWS EKS agent runtime services with FastAPI, Pydantic, LangGraph, and MCP Tool Servers, boosting governed task completion by 41% for internal users.',
      'Automated model promotion through MLflow, GitHub Actions, Terraform, Docker, and deployment gates, shortening release cycles from 9 days to 2 days while keeping rollback paths traceable.',
      'Built ML pipelines with Python, Snowflake, Airflow, Feature Store patterns, and Batch Scoring, helping forecasting, recommendation, and risk models reach production with dependable data flow.',
      'Tuned LLMOps workflows with LangSmith, Evidently, and CloudWatch, giving platform teams earlier signals on inference quality, bias, and data changes.',
      'Secured GenAI services through Responsible AI controls, RBAC, PII Redaction, Audit Logs, Model Cards, and Prompt Injection Defense, helping security and product teams approve AI releases with clearer governance.',
      'Connected Amazon Bedrock, OpenAI, Anthropic, RAG, and Vector Databases into enterprise workflows, enabling agents to retrieve business context and return structured outputs.',
      'Guided 11 engineers on FastAPI service design, pytest coverage, ML Pipelines, architecture reviews, and production troubleshooting, strengthening delivery across research, product, and platform teams.'
    ],
    stack: ['Python', 'FastAPI', 'SageMaker', 'MLflow', 'EKS', 'LangGraph', 'MCP']
  },
  {
    role: 'AI Engineer Apprentice',
    company: 'Vizcloud',
    period: 'Dec 2024 - May 2025',
    location: 'Remote, USA',
    icon: FaLaptopCode,
    bullets: [
      'Converted 3 production ML services from notebooks into FastAPI endpoints with Python, Snowflake, Docker, and Automated Retraining, giving U.S. product teams dependable access to churn, propensity, and forecasting outputs.',
      'Modeled customer behavior, event history, product usage, and business signals through Feature Engineering in Snowflake and Python, making supervised training datasets cleaner for deployment review.',
      'Introduced MLOps release patterns with MLflow, SageMaker Model Registry, CloudWatch drift alerts, and deployment metadata, creating a traceable path for model versioning and production approval.',
      'Piloted 2 governed RAG workflows with Azure OpenAI, Amazon Bedrock, LangChain, and Prompt Engineering, allowing business users to test GenAI responses before rollout.',
      'Hardened GitLab CI pipelines with pytest, Docker builds, dependency checks, and container validation, lifting test coverage to 82% and giving ML service releases stronger quality control.',
      'Packaged Model Serving standards with FastAPI, Pydantic, REST APIs, and structured responses, allowing downstream applications to consume predictions with fewer handoff issues.'
    ],
    stack: ['Python', 'Snowflake', 'Docker', 'Azure OpenAI', 'Bedrock', 'GitLab CI']
  },
  {
    role: 'Graduate Research Assistant',
    company: 'University of North Texas',
    period: 'Nov 2023 - May 2024',
    location: 'Denton, TX',
    icon: FaMicroscope,
    bullets: [
      'Researched RAG, Prompt Engineering, Model Evaluation, and ML Pipelines for production ML and LLM system design, contributing analysis and prototypes to faculty-led AI research directions.',
      'Built Python and SQL workflows for Feature Engineering, Data Validation, Hybrid Retrieval, and model scoring, giving faculty teams cleaner datasets for applied ML experiments.',
      'Created evaluation harnesses with Python, pytest, RAG, and structured output checks, helping research teams compare response quality across model and prompt variants.',
      'Trained PyTorch and Scikit-learn models for Predictive Modeling and Deep Learning experiments, setting dependable baselines for student and faculty model development.',
      'Packaged research models into FastAPI services with Docker, Pydantic, and REST APIs, creating 4 internal APIs for easier testing, reuse, and deployment review.',
      'Supported faculty-led coursework and research activities by guiding students on Python, Machine Learning, Model Training, testing practices, and AWS S3-based cloud workflows.'
    ],
    stack: ['Python', 'SQL', 'PyTorch', 'Scikit-learn', 'FastAPI', 'AWS S3']
  },
  {
    role: 'Project Engineer - AI/ML Platform Engineering',
    company: 'Wipro Technologies',
    period: 'Apr 2022 - Jul 2023',
    location: 'India',
    icon: FaCogs,
    bullets: [
      'Developed Python, C++, FastAPI, and REST API services for a client analytics platform processing 2.4 TB of daily telemetry, giving ML teams reliable production data access.',
      'Translated telemetry signals into Scikit-learn scoring components with Python, SQL, Docker, and Batch Scoring, turning raw events into anomaly and priority outputs.',
      'Orchestrated GitLab CI and Jenkins workflows with pytest and Docker validation, boosting release velocity by 3 times while keeping ML changes easier to validate.',
      'Redesigned Linux configurations and performance limits on production workloads, cutting server memory usage by 24% for scoring services.',
      'Reduced false positive alerting by tuning ML models and validation logic, keeping operations teams focused on true severity-1 incidents.'
    ],
    stack: ['Python', 'C++', 'FastAPI', 'Scikit-learn', 'Docker', 'Linux', 'GitLab CI']
  },
  {
    role: 'Associate Machine Learning Engineer',
    company: 'HDFC Bank',
    period: 'May 2020 - Mar 2022',
    location: 'India',
    icon: FaNetworkWired,
    bullets: [
      'Supported Python, Scikit-learn, pandas, and SQL model work for credit risk, fraud detection, churn, and case prioritization, helping predictive decisions across 18 million retail banking customers.',
      'Contributed to Airflow, Oracle, Teradata, and SQL pipelines for recurring Batch Scoring, cutting manual model operations effort by 62% during production cycles.',
      'Built TensorFlow, PyTorch, and Scikit-learn models for customer propensity, risk segmentation, and fraud signal ranking, giving banking teams clearer signals for daily prioritization.',
      'Assisted with overnight Batch Scoring workflow updates using Python, Airflow, and SQL checks, bringing model output delivery down to 90 minutes for next-day actions.',
      'Prepared Feature Engineering datasets from transactions, customer profiles, product usage, and service history using SQL, pandas, and NumPy, strengthening model inputs for fraud and churn use cases.'
    ],
    stack: ['Python', 'Scikit-learn', 'SQL', 'Airflow', 'TensorFlow', 'PyTorch']
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative bg-[#050505] text-white py-32 px-6 md:px-12 overflow-hidden select-none">
      <div className="absolute top-1/3 right-0 w-[420px] h-[420px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[11px] font-mono uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
            <span className="text-red-500 font-bold">EPISODE 03</span><span className="text-white/40">|</span><span>EXPERIENCE</span>
          </div>
          <h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tighter">THE <span className="text-red-500">CAREER CUT.</span></h2>
        </div>

        <div className="flex flex-col gap-10">
          {experience.map((item, index) => (
            <Hover3D key={index} className="w-full group" depth={0}>
              <article 
                className="w-full relative flex flex-col lg:flex-row gap-8 p-8 md:p-12 rounded-[2rem] bg-[#141414]/90 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-red-600/60 hover:shadow-[0_45px_100px_rgba(229,9,20,0.3)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Left Column: Metadata */}
                <div className="lg:w-1/3 flex flex-col gap-4" style={{ transform: 'translateZ(30px)' }}>
                  <div>
                    <span className="inline-block px-3 py-1 bg-red-600/10 border border-red-600/20 text-red-500 font-mono text-xs uppercase tracking-widest rounded-md mb-4 shadow-sm group-hover:shadow-[0_0_15px_#E50914] transition-shadow">
                      {item.period}
                    </span>
                    <div className="flex items-center gap-4 mb-4">
                      <ThreeDIcon size="text-4xl" color="text-white group-hover:text-red-500 transition-colors">
                        <item.icon />
                      </ThreeDIcon>
                      <h3 className="text-2xl md:text-4xl font-black text-white leading-[1.1] tracking-tight group-hover:text-red-500 transition-colors drop-shadow-md">
                        {item.role}
                      </h3>
                    </div>
                  </div>
                  <div className="text-white/70">
                    <p className="font-bold text-lg">{item.company}</p>
                    <p className="font-light text-sm">{item.location}</p>
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-white/10 flex flex-wrap gap-2">
                    {item.stack.map((tech, i) => (
                      <span key={i} className="text-[10px] font-mono text-white/70 bg-white/5 border border-white/10 px-2 py-1 rounded group-hover:border-red-600/30 transition-colors shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Detailed Bullet Points */}
                <div className="lg:w-2/3 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8 flex flex-col" style={{ transform: 'translateZ(50px)' }}>
                  <ul className="space-y-4">
                    {item.bullets.slice(0, 5).map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <span className="text-red-500 font-bold mt-1 shadow-[0_0_10px_rgba(229,9,20,0.8)] text-lg leading-none">&#8250;</span>
                        <p className="text-sm md:text-base text-white/80 font-light leading-relaxed">
                          {bullet}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* 3D Accent Corner */}
                <div className="absolute bottom-6 right-6 w-3 h-3 rounded-full bg-red-600 group-hover:shadow-[0_0_20px_#E50914] transition-all opacity-0 group-hover:opacity-100" style={{ transform: 'translateZ(60px)' }} />
              </article>
            </Hover3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
