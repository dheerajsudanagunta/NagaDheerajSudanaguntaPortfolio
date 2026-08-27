import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Hover3D from './Hover3D';
import { FaCopy, FaCheck } from 'react-icons/fa';

const contactDetails = [
  {
    title: 'Location',
    value: 'Flower Mound, TX (Open to Relocate)',
    tag: 'BASE'
  },
  {
    title: 'Phone',
    value: '+1 (940) 629-8820',
    type: 'phone',
    tag: 'COMMS'
  },
  {
    title: 'Email',
    value: [
      
      'dheerajsudanaguta19@gmail.com'
    ],
    type: 'email',
    tag: 'DIRECT'
  },
  {
    title: 'GitHub',
    value: 'github.com/dheerajsudanagunta',
    link: 'https://github.com/dheerajsudanagunta',
    tag: 'CODE'
  }
];

const Contact = () => {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "20%"]);

  return (
    <section ref={ref} id="contact" className="bg-[#0b0b0b] w-full min-h-screen relative overflow-hidden flex items-center pt-32 pb-32 border-t border-white/10 select-none">
      
      {/* Background Cinematic Red Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0"></div>

      {/* Huge Background Parallax Netflix Watermark Text */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-10"
      >
        <h1 
          className="text-[25vw] font-black uppercase text-transparent leading-[0.75] tracking-tighter mix-blend-overlay"
          style={{ WebkitTextStroke: '2px rgba(229,9,20,0.5)' }}
        >
          CONTACT
        </h1>
        <h1 
          className="text-[25vw] font-black uppercase text-transparent leading-[0.75] tracking-tighter mix-blend-overlay mt-[-4vw]"
          style={{ WebkitTextStroke: '2px rgba(255,255,255,0.2)' }}
        >
          CONNECT
        </h1>
      </motion.div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full mb-16 md:mb-24">
          <div className="flex items-center justify-between mb-8 md:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-red-600/10 border border-red-600/30 text-xs font-mono uppercase tracking-widest text-red-500">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
              <span>EPISODE 08 // GET IN TOUCH</span>
            </div>
            <span className="text-xs font-mono text-white/40 tracking-wider hidden md:block">
              // LET'S BUILD SOMETHING CINEMATIC
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-center md:text-left">
            CONTACT <span className="text-red-500">ME.</span>
          </h2>
        </div>

        {/* 3D Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 w-full">
          {contactDetails.map((item, idx) => (
            <Hover3D key={idx} className="w-full">
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full relative z-20 pointer-events-auto">
                  <ContactCard item={item} />
                </a>
              ) : (
                <ContactCard item={item} />
              )}
            </Hover3D>
          ))}
        </div>
        
      </div>
    </section>
  );
};

const CopyButton = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy}
      className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all relative z-30 pointer-events-auto flex items-center justify-center shrink-0 shadow-lg border border-white/5 hover:border-white/20"
      title="Copy to clipboard"
    >
      {copied ? <FaCheck size={14} className="text-green-500" /> : <FaCopy size={14} />}
    </button>
  );
};

const ContactValue = ({ value, type }) => {
  const isEmail = type === 'email';
  const isPhone = type === 'phone';
  const isCopyable = isEmail || isPhone;
  
  let href = null;
  if (isEmail) href = `mailto:${value}`;
  if (isPhone) href = `tel:${value.replace(/[^0-9+]/g, '')}`;

  const contentClass = `text-lg md:text-xl font-black tracking-tight text-white transition-colors duration-300 break-all ${href ? 'group-hover:text-red-500 hover:!text-red-400 underline decoration-red-500/0 hover:decoration-red-500/50 underline-offset-4' : 'group-hover:text-red-500'}`;

  return (
    <div className="flex items-center gap-4 w-full justify-between">
      <div className="flex-1 min-w-0 relative z-20 pointer-events-auto">
        {href ? (
          <a href={href} className="inline-block max-w-full">
            <span className={contentClass}>{value}</span>
          </a>
        ) : (
          <span className={contentClass}>{value}</span>
        )}
      </div>
      {isCopyable && (
        <CopyButton textToCopy={value} />
      )}
    </div>
  );
};

const ContactCard = ({ item }) => (
  <div 
    className="w-full h-full min-h-[220px] p-8 md:p-10 flex flex-col justify-between rounded-[2rem] bg-[#141414]/90 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group hover:border-red-600/60 transition-all duration-500 relative overflow-hidden"
    style={{ transformStyle: 'preserve-3d' }}
  >
    {/* Real-time mouse hover spotlight highlight */}
    <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

    <div className="relative z-10 flex items-center justify-between" style={{ transform: 'translateZ(30px)' }}>
      <span className="text-xs font-mono text-white/50 tracking-widest uppercase">{item.title}</span>
      <span className="px-2 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono tracking-widest uppercase rounded">
        {item.tag}
      </span>
    </div>

    <div className="relative z-10 mt-auto pt-8 flex flex-col gap-4" style={{ transform: 'translateZ(50px)' }}>
      {Array.isArray(item.value) ? (
        item.value.map((val, idx) => (
          <ContactValue key={idx} value={val} type={item.type} />
        ))
      ) : (
        <ContactValue value={item.value} type={item.type} />
      )}
    </div>

    {/* 3D Accent Corner */}
    <div className="absolute bottom-6 right-6 w-2.5 h-2.5 rounded-full bg-red-600 group-hover:shadow-[0_0_20px_#E50914] transition-all opacity-0 group-hover:opacity-100" style={{ transform: 'translateZ(60px)' }} />
  </div>
);

export default Contact;
