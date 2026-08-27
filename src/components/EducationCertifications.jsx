import { motion } from 'framer-motion';
import Hover3D from './Hover3D';
import ThreeDIcon from './ThreeDIcon';
import { FaGraduationCap, FaUniversity, FaMapMarkerAlt } from 'react-icons/fa';

const education = [
  { 
    degree: 'Master of Science, Advanced Data Analytics', 
    school: 'University of North Texas', 
    location: 'Denton, TX',
    gpa: '3.9 GPA',
    highlight: 'AI & DATA ENGINEERING',
    icon: FaGraduationCap
  },
  { 
    degree: 'Bachelor of Technology, Electronics & Comm. Eng.', 
    school: 'Vellore Institute of Technology', 
    location: 'Vellore, India',
    gpa: 'FIRST CLASS',
    highlight: 'SIGNAL PROCESSING & ML',
    icon: FaUniversity
  }
];

const EducationCertifications = () => (
  <section id="education" className="relative bg-[#0b0b0b] text-white py-32 px-6 md:px-12 overflow-hidden select-none">
    <div className="absolute bottom-0 left-1/4 w-[450px] h-[300px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[11px] font-mono uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
          <span className="text-red-500 font-bold">EPISODE 06</span><span className="text-white/40">|</span><span>EDUCATION</span>
        </div>
        <h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tighter">THE <span className="text-red-500">FOUNDATION.</span></h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {education.map((item, i) => (
          <Hover3D key={i} className="w-full h-full flex flex-col">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }} 
              initial={{ opacity: 0, y: 30 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.7, delay: i * 0.2 }} 
              className="relative p-8 md:p-10 flex-1 flex flex-col justify-between rounded-[2.5rem] bg-[#121212]/90 backdrop-blur-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6)] group overflow-hidden hover:border-red-600/40 transition-all duration-500"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/15 via-transparent to-black opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                
                <div className="flex flex-wrap justify-between items-start gap-4 mb-10" style={{ transform: 'translateZ(30px)' }}>
                  <div className="px-3 py-1.5 bg-red-600/10 border border-red-500/20 rounded font-mono text-[10px] uppercase text-red-500 font-bold tracking-widest shadow-inner">
                    {item.highlight}
                  </div>
                </div>
                
                <div className="mb-10 flex-1 flex flex-col justify-center" style={{ transform: 'translateZ(50px)' }}>
                  <div className="mb-4">
                    <ThreeDIcon size="text-4xl" color="text-white group-hover:text-red-500 transition-colors">
                      <item.icon />
                    </ThreeDIcon>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white leading-[1.1] tracking-tight mb-6 group-hover:text-red-500 transition-colors drop-shadow-md">
                    {item.degree}
                  </h3>
                  <div className="flex items-center gap-4">
                    <span className="w-12 h-[2px] bg-red-600/80 rounded-full" />
                    <p className="text-white/80 font-medium text-sm md:text-sm uppercase tracking-[0.2em]">{item.school}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap justify-between items-end pt-6 border-t border-white/10" style={{ transform: 'translateZ(40px)' }}>
                  <div className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-widest">
                    <ThreeDIcon size="text-sm" color="text-red-500/70">
                      <FaMapMarkerAlt />
                    </ThreeDIcon>
                    {item.location}
                  </div>
                </div>

              </div>
            </motion.div>
          </Hover3D>
        ))}
      </div>
    </div>
  </section>
);

export default EducationCertifications;
