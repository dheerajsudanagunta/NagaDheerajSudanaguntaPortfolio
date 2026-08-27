import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hover3D from './Hover3D';
import { FaGithub } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

// Selected projects based on Dheeraj's AI/ML, MLOps, and data engineering work.
const projectsData = [
  {
    title: "Enterprise GenAI Knowledge Assistant",
    category: "Generative AI & Enterprise Knowledge",
    description: "Built a governed LLM assistant with Python, FastAPI, LangChain, RAG, hybrid retrieval, reranking, OpenAI, Anthropic, and Amazon Bedrock. Added Pydantic, prompt engineering, RBAC, PII redaction, audit logs, prompt-injection defense, LangSmith, Evidently, CloudWatch, and model evaluation checks.",
    tags: ["Python", "FastAPI", "RAG", "LangChain", "Bedrock"],
    match: "99%",
    episode: "S01 E01"
  },
  {
    title: "Customer Risk and Propensity Prediction System",
    category: "Machine Learning & Decisioning",
    description: "Developed Python, Scikit-learn, TensorFlow, pandas, NumPy, and SQL models for customer risk, churn likelihood, and product propensity. Built Snowflake and Airflow feature engineering workflows with validation, reconciliation, batch scoring, FastAPI, Docker, MLflow, and SageMaker Model Registry practices.",
    tags: ["Python", "Scikit-learn", "TensorFlow", "Snowflake", "Airflow"],
    match: "98%",
    episode: "S01 E02"
  },
  {
    title: "Private GPT",
    category: "Generative AI",
    description: "A privacy-first AI assistant enabling local LLM interaction. Built with Python, FastAPI, Gradio, and Ollama to support RAG, semantic search, and document summarization entirely on your local machine without exposing sensitive data.",
    tags: ["Python", "FastAPI", "Gradio", "Ollama", "RAG"],
    match: "97%",
    episode: "S01 E03",
    github: "https://github.com/dheerajsudanagunta/Private-gpt"
  },
  {
    title: "AI-Powered Intelligent Data & Vision Analytics Platform",
    category: "Machine Learning & Vision Analytics",
    description: "A Unified Conversational System integrating data querying, ML modeling, and vision processing. Built with Streamlit, LangChain, Groq, and OpenAI, enabling users to analyze documents, databases, and images in a single dashboard.",
    tags: ["Streamlit", "LangChain", "OpenAI", "Groq", "CV"],
    match: "96%",
    episode: "S01 E04",
    github: "https://github.com/dheerajsudanagunta/AI-Powered-Intelligent-Data-Vision-Analytics-Platform"
  },
  {
    title: "Telecom Churn ML Prediction",
    category: "Machine Learning & Deployment",
    description: "An end-to-end Machine Learning application that predicts telecom customer churn based on usage and demographics. Deployed using FastAPI and Docker to provide real-time probability-based predictions via a web interface.",
    tags: ["Python", "Scikit-learn", "FastAPI", "Docker"],
    match: "95%",
    episode: "S01 E05",
    github: "https://github.com/dheerajsudanagunta/telecom_churn_ML"
  }
];

const Projects = ({ items = projectsData, sectionId = 'projects', watermark = 'ORIGINALS' }) => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Set initial origins (Centered in viewport)
      gsap.set([folderBackRef.current, folderFrontRef.current], { 
        xPercent: -50, 
        yPercent: -50 
      });
      gsap.set(folderFrontRef.current, { transformOrigin: "bottom center" });
      
      const getGridPos = (index) => {
        let row, col;
        if (index < 3) { row = 0; col = index; }
        else if (index === 3) { row = 1; col = 0; }
        else if (index === 4) { row = 1; col = 2; }
        else { 
          row = 2; 
          if (items.length === 6 && index === 5) {
            col = 1;
          } else {
            col = index - 5; 
          }
        }
        return { row, col };
      };

      cardsRef.current.forEach((card) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.85,
          x: 0,
          y: 0,
        });
      });

      let mm = gsap.matchMedia();

      mm.add({
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)"
      }, (context) => {
        let { isDesktop, isMobile } = context.conditions;

        if (isDesktop) {
          let floatTween;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 50%", 
              end: "bottom 50%",
              toggleActions: "play reverse play reverse",
              onEnter: () => { if (floatTween) floatTween.kill(); },
              onEnterBack: () => { if (floatTween) floatTween.kill(); },
              onLeave: () => { if (floatTween) floatTween.kill(); },
              onLeaveBack: () => { if (floatTween) floatTween.kill(); }
            },
            onComplete: () => {
              floatTween = gsap.to(cardsRef.current, {
                y: "+=12",
                rotation: "+=1",
                duration: 3.5,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                stagger: { amount: 1.5, from: "random" }
              });
            }
          });

          // 1. Folder opens with smooth rotation
          tl.to(folderFrontRef.current, {
            rotationX: -130,
            duration: 1.2,
            ease: "power3.inOut"
          });

          // 2. Cards rise up collectively
          tl.to(cardsRef.current, {
            y: -140,
            scale: 0.9,
            zIndex: 70,
            duration: 0.6,
            stagger: 0.04,
            ease: "back.out(1.2)"
          }, "-=0.6");

          // 3. Cards magically spread out into an ultra-clean blockbuster grid layout
          tl.to(cardsRef.current, {
            x: (i) => {
              const w = Math.max(...cardsRef.current.map(c => c?.offsetWidth || 0)) || 360;
              const gap = 40;
              const { col } = getGridPos(i);
              return (col - 1) * (w + gap);
            },
            y: (i) => {
              const h = Math.max(...cardsRef.current.map(c => c?.offsetHeight || 0)) || 240;
              const gap = 40;
              const { row } = getGridPos(i);
              return (row - 1) * (h + gap);
            },
            rotation: () => gsap.utils.random(-3, 3),
            scale: 1,
            duration: 1.4,
            stagger: { amount: 0.4, from: "center" },
            ease: "expo.out"
          }, "-=0.2");
        }

        if (isMobile) {
          // No GSAP animation for mobile, rely entirely on native CSS scroll snap
          mobileCardsRef.current.forEach((card) => {
            if (card) {
              gsap.set(card, { clearProps: "all" });
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id={sectionId} ref={containerRef} className="bg-[#0b0b0b] min-h-[100svh] md:min-h-[170vh] relative font-sans overflow-x-clip text-white w-full flex items-center justify-center py-24 md:py-40 select-none">
      
      {/* Background Netflix Cinematic Title Watermark */}
      <div className="absolute top-10 left-0 w-full flex items-start justify-center pointer-events-none z-0">
        <h1 className="text-[14vw] sm:text-[17vw] md:text-[20vw] font-black text-white/[0.03] tracking-tighter leading-none whitespace-nowrap uppercase">
          {watermark}
        </h1>
      </div>

      <div className="absolute top-8 left-6 md:left-12 z-10 text-xs font-mono uppercase tracking-[0.35em] text-red-500">
        {sectionId === 'certifications' ? 'Certifications' : 'Projects'}
      </div>

      {/* Ambient Crimson Glow behind folder */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Main Perspective Container */}
      <div className="mt-12 relative w-full max-w-7xl h-full flex items-center justify-center perspective-[2000px] z-10">
        
        {/* Origin Container */}
        <div className="relative w-0 h-0 transform-style-3d">
          
          {/* Folder Back */}
          <div 
            ref={folderBackRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#141414] rounded-[24px] border border-red-600/40 shadow-[0_20px_50px_rgba(229,9,20,0.25)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#1f1f1f] rounded-t-xl border-t border-red-600/30" />
            <div className="relative z-10 text-red-600 font-mono font-black text-2xl tracking-widest uppercase opacity-60">
              CERTIFICATION_VAULT
            </div>
          </div>

          {/* Desktop Project Cards */}
          {items.map((project, i) => (
            <div 
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="hidden md:block absolute w-[80vw] md:w-[33vw] max-w-[380px] aspect-[16/10] will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <Hover3D className="w-full h-full">
                <div className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#141414]/95 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-500 group hover:border-red-600 hover:shadow-[0_45px_100px_rgba(229,9,20,0.4)] cursor-pointer relative z-10 p-7 flex flex-col justify-between" style={{ transformStyle: 'preserve-3d' }}>
                
                {/* Top Card Header */}
                <div className="flex items-center justify-between" style={{ transform: 'translateZ(30px)' }}>
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-2.5 py-1 rounded border border-red-600/20">
                    {project.episode}
                  </span>
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors relative z-20 pointer-events-auto flex items-center">
                        <FaGithub size={18} />
                      </a>
                    )}
                    <span className="text-xs font-mono text-red-400 font-bold">{project.match} Match</span>
                    <span className="text-[10px] font-mono border border-white/30 px-1 text-white/70">HD</span>
                  </div>
                </div>

                {/* Middle Title & Description */}
                <div className="space-y-2 my-auto" style={{ transform: 'translateZ(50px)' }}>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/40">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-red-500 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/70 font-light leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10" style={{ transform: 'translateZ(40px)' }}>
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono text-white/70 bg-white/5 px-2 py-0.5 rounded group-hover:border-red-600/30 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Red Glowing Corner Accent */}
                <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-red-600 group-hover:shadow-[0_0_20px_#E50914] transition-all" style={{ transform: 'translateZ(60px)' }} />
              </div>
              </Hover3D>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div 
            ref={folderFrontRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          />

        </div>
      </div>

      {/* Mobile Swipe Hint */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center items-center z-30 md:hidden pointer-events-none opacity-50 animate-pulse">
        <span className="text-xs font-mono tracking-[0.2em] text-white uppercase flex items-center gap-2">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
          Swipe to view more
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </span>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div 
        ref={mobileCarouselRef}
        className="md:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-auto py-12 flex items-center gap-6 px-[12.5vw] z-[100] snap-x snap-mandatory overflow-x-auto overflow-y-hidden hide-scrollbar touch-pan-x"
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        {items.map((project, i) => (
          <div 
            key={`mob-${i}`}
            ref={el => mobileCardsRef.current[i] = el}
            className="shrink-0 w-[82vw] sm:w-[360px] min-h-[360px] snap-center will-change-transform relative z-10 flex"
          >
            <div className="w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#141414] p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between" style={{ transform: 'translateZ(30px)' }}>
                <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 bg-red-600/10 px-2 py-0.5 rounded">
                  {project.episode}
                </span>
                <div className="flex items-center gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors relative z-20 pointer-events-auto flex items-center">
                      <FaGithub size={18} />
                    </a>
                  )}
                  <span className="text-xs font-mono text-red-400 font-bold">{project.match} Match</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-white">{project.title}</h3>
                <p className="text-sm text-white/70 font-light">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                {project.tags.slice(0, 3).map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;
