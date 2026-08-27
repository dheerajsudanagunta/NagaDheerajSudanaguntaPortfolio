import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const certifications = ['AWS Certified Machine Learning Engineer - Associate', 'Oracle 2025 Certified AI Foundations Associate', 'Microsoft Certified: Azure Data Fundamentals DP-900', 'DeepLearning.AI Deep Learning Specialization', 'Generative AI with Large Language Models - Coursera', 'Develop with Python for AI and Machine Learning - LinkedIn Learning'];

const Certifications = () => {
  const sectionRef = useRef(null); const folderRef = useRef(null); const cardRefs = useRef([]);
  useEffect(() => { const ctx = gsap.context(() => { gsap.set(folderRef.current, { transformOrigin: 'bottom center' }); gsap.set(cardRefs.current, { y: 70, opacity: 0, rotation: (i) => (i % 2 ? 4 : -4) }); gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } }).to(folderRef.current, { rotationX: -115, duration: 0.9, ease: 'power3.inOut' }).to(cardRefs.current, { y: 0, opacity: 1, rotation: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(1.2)' }, '-=0.35'); }, sectionRef); return () => ctx.revert(); }, []);
  return <section id="certifications" ref={sectionRef} className="relative bg-[#050505] text-white py-32 px-6 md:px-12 overflow-hidden select-none"><div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-black pointer-events-none" /><div className="relative z-10 max-w-7xl mx-auto"><div className="mb-14"><div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[11px] font-mono uppercase tracking-widest"><span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" /><span className="text-red-500 font-bold">EPISODE 07</span><span className="text-white/40">|</span><span>CERTIFICATIONS</span></div><h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tighter">PROOF OF <span className="text-red-500">CRAFT.</span></h2></div><div className="relative min-h-[480px] flex items-center justify-center perspective-[1200px]"><div ref={folderRef} className="absolute bottom-2 w-full max-w-5xl h-36 rounded-3xl bg-gradient-to-br from-red-700/70 to-[#26090c] border border-red-500/50 shadow-2xl" /><div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl">{certifications.map((cert, index) => <article key={cert} ref={(el) => { cardRefs.current[index] = el; }} className="p-6 min-h-[150px] rounded-2xl bg-[#171717]/95 border border-white/15 shadow-2xl"><span className="text-red-500 text-xs font-mono">0{index + 1}</span><h3 className="mt-5 text-base font-bold leading-snug">{cert}</h3></article>)}</div></div></div></section>;
};

export default Certifications;
