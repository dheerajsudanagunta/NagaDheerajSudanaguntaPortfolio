import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hover3D from './Hover3D';
import ThreeDIcon from './ThreeDIcon';
import { FaPython, FaBrain, FaRobot, FaCloud, FaDatabase, FaShieldAlt } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  { 
    title: 'Python & AI Engineering', 
    desc: 'Developing production services and ML applications with Python, FastAPI, Pydantic, pytest, PyTorch, TensorFlow, and scikit-learn.', 
    tag: 'CORE ENGINEERING',
    icon: FaPython,
    skills: ['Python', 'FastAPI', 'PyTorch', 'TensorFlow', 'Scikit-learn'] 
  },
  { 
    title: 'Generative AI & LLMs', 
    desc: 'Shipping RAG and agentic systems with retrieval, reranking, evaluation, prompt engineering, and structured enterprise outputs.', 
    tag: 'GENAI SYSTEMS',
    icon: FaBrain,
    skills: ['RAG', 'LangChain', 'LangGraph', 'LlamaIndex', 'MCP'] 
  },
  { 
    title: 'AI & Machine Learning', 
    desc: 'Connecting foundation models and enterprise context through governed, observable, and secure AI workflows.', 
    tag: 'INTELLIGENCE',
    icon: FaRobot,
    skills: ['OpenAI', 'Anthropic', 'Bedrock', 'Azure OpenAI', 'Vector DBs'] 
  },
  { 
    title: 'MLOps & Cloud Infrastructure', 
    desc: 'Deploying, promoting, monitoring, and retraining models across AWS, Kubernetes, and infrastructure-as-code workflows.', 
    tag: 'INFRASTRUCTURE',
    icon: FaCloud,
    skills: ['SageMaker', 'MLflow', 'EKS', 'Docker', 'Terraform'] 
  },
  { 
    title: 'Data & Model Operations', 
    desc: 'Building reliable data flows and model operations with feature engineering, validation, batch scoring, and complex SQL.', 
    tag: 'DATA SYSTEMS',
    icon: FaDatabase,
    skills: ['Snowflake', 'Airflow', 'Kafka', 'SQL', 'Feature Store'] 
  },
  { 
    title: 'Observability & AI Safety', 
    desc: 'Making AI services measurable and safer with evaluation, drift and bias monitoring, telemetry, access control, and auditability.', 
    tag: 'TRUSTED AI',
    icon: FaShieldAlt,
    skills: ['LangSmith', 'Evidently', 'OpenTelemetry', 'Prometheus', 'RBAC'] 
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRefs = useRef([]);
  const textRefs = useRef([]);

  const handleScroll = (e) => {
    if (window.innerWidth >= 769) return;
    const container = e.target;
    const center = container.scrollLeft + container.offsetWidth / 2;
    
    let activeIdx = 0;
    let minDiff = Infinity;
    
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        activeIdx = i;
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, { scale: i === activeIdx ? 1 : 0.9, duration: 0.4, ease: "power2.out", overwrite: "auto" });
      }
    });

    bgRefs.current.forEach((bg, i) => {
      if (bg) gsap.to(bg, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: "auto" });
    });
    
    textRefs.current.forEach((txt, i) => {
      if (txt) gsap.to(txt, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: "auto" });
    });
  };

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const updateCards = (p) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;
            
            const radius = 1800; 
            const angleSpread = 18; 
            
            const angle = offset * angleSpread;
            const rad = angle * Math.PI / 180;
            
            const x = Math.sin(rad) * radius;
            const y = radius - (Math.cos(rad) * radius); 
            const z = -Math.abs(offset) * 50; 
            
            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const rotateZ = angle; 
            
            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);

            gsap.set(card, {
              x: x,
              y: y,
              z: z,
              scale: scale,
              rotationZ: rotateZ,
              rotationY: 0, 
              opacity: opacity,
              zIndex: zIndex,
            });
          });

          bgRefs.current.forEach((bg, i) => {
              if (!bg) return;
              const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
              gsap.set(bg, { opacity: itemOpacity });
              
              if (textRefs.current[i]) {
                  gsap.set(textRefs.current[i], { opacity: itemOpacity });
              }
          });
        };

        updateCards(0);

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=500%", 
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (skillCategories.length - 1);
            updateCards(p);
          }
        });
      });

      mm.add("(max-width: 768px)", () => {
        // No GSAP animation for mobile, rely entirely on native CSS scroll snap
        cardsRef.current.forEach((card, i) => {
           if (card) {
             gsap.set(card, { clearProps: "all" });
           }
        });
        
        bgRefs.current.forEach((bg, i) => {
           if (bg) gsap.set(bg, { clearProps: "all", opacity: 0 }); // Hide backgrounds on mobile for simplicity
        });
        
        textRefs.current.forEach((txt, i) => {
           if (txt) gsap.set(txt, { clearProps: "all", opacity: 0 }); // Hide massive text on mobile
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="skills"
      ref={sectionRef} 
      className="relative w-full h-screen bg-[#0b0b0b] text-white overflow-hidden flex items-center justify-center md:[perspective:1000px] select-none"
    >
      {/* Dynamic Netflix Dark Background Vignettes */}
      {skillCategories.map((_, i) => (
        <div 
          key={i}
          ref={el => bgRefs.current[i] = el}
          className="absolute inset-0 z-0 pointer-events-none opacity-0 bg-gradient-to-tr from-black via-[#140203] to-black"
        />
      ))}

      {/* Massive Background Typography (Netflix Red & White Outline) */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        {skillCategories.map((_, i) => (
          <h1 
            key={`text-${i}`}
            ref={el => textRefs.current[i] = el}
            className="absolute text-[22vw] md:text-[18vw] font-black uppercase text-transparent leading-none tracking-tighter mix-blend-overlay"
            style={{ 
               WebkitTextStroke: `2px ${i % 2 === 0 ? 'rgba(229,9,20,0.3)' : 'rgba(255,255,255,0.15)'}`,
               opacity: 0 
            }}
          >
            SKILLS
          </h1>
        ))}
      </div>

      <div className="absolute top-8 left-6 md:left-12 z-20 text-xs font-mono uppercase tracking-[0.35em] text-red-500">
        Skills
      </div>

      {/* Carousel Container */}
      <div 
        className="relative w-full h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center px-[10vw] md:px-0 gap-4 md:gap-0 touch-pan-x"
        onScroll={handleScroll}
      >
        {skillCategories.map((category, i) => (
          <div 
            key={i}
            ref={el => cardsRef.current[i] = el}
            className="md:absolute relative shrink-0 snap-center w-[82vw] sm:w-[360px] md:w-[440px] h-[460px] md:h-[540px]">
            <Hover3D className="w-full h-full">
              <div className="w-full h-full rounded-[32px] p-8 md:p-10 bg-[#141414]/95 backdrop-blur-2xl border border-white/15 flex flex-col justify-between overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.9)] hover:border-red-600/80 transition-colors duration-500" style={{ transformStyle: 'preserve-3d' }}>
            {/* Inner Red Glossy Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
            
            {/* Top Card Metadata */}
            <div className="flex items-center justify-between relative z-10" style={{ transform: 'translateZ(30px)' }}>
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-3 py-1 rounded border border-red-600/20">
                {category.tag}
              </span>
              <span className="text-xs font-mono text-white/40">
                [ 0{i + 1} / 06 ]
              </span>
            </div>

            {/* Middle Title & Description */}
            <div className="space-y-4 relative z-10 my-auto" style={{ transform: 'translateZ(50px)' }}>
              <div className="mb-2">
                <ThreeDIcon size="text-3xl" color="text-white group-hover:text-red-500 transition-colors">
                  <category.icon />
                </ThreeDIcon>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight group-hover:text-red-500 transition-colors duration-300">
                {category.title}
              </h3>
              <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
                {category.desc}
              </p>
            </div>

            {/* Bottom Skill Badges */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10 relative z-10" style={{ transform: 'translateZ(40px)' }}>
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-3 py-1 rounded group-hover:border-red-600/30 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Bottom Glow Accent */}
            <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-red-600 group-hover:shadow-[0_0_20px_#E50914] transition-all" style={{ transform: 'translateZ(60px)' }} />
              </div>
            </Hover3D>
          </div>
        ))}
      </div>

      {/* Swipe Hint for Mobile */}
      <div className="absolute bottom-12 left-0 w-full flex justify-center items-center z-30 md:hidden pointer-events-none opacity-50 animate-pulse">
        <span className="text-xs font-mono tracking-[0.2em] text-white uppercase flex items-center gap-2">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
          Swipe to view more
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </span>
      </div>

    </section>
  );
};

export default Skills;
