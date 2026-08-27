import FolderCollection from './Projects';

const certificationItems = [
  { title: 'AWS Certified Machine Learning Engineer - Associate', category: 'AWS Certification', description: 'Validated expertise in building, deploying, and operating production machine learning systems on AWS.', tags: ['AWS', 'Machine Learning', 'SageMaker'], match: '100%', episode: 'CERT 01' },
  { title: 'Oracle 2025 Certified AI Foundations Associate', category: 'Oracle Certification', description: 'Foundational credential covering artificial intelligence concepts, applications, and responsible AI principles.', tags: ['Oracle', 'AI Foundations'], match: '100%', episode: 'CERT 02' },
  { title: 'Microsoft Certified: Azure Data Fundamentals DP-900', category: 'Microsoft Certification', description: 'Credential covering core data concepts and data services across the Microsoft Azure ecosystem.', tags: ['Microsoft', 'Azure', 'Data'], match: '100%', episode: 'CERT 03' },
  { title: 'DeepLearning.AI Deep Learning Specialization', category: 'DeepLearning.AI', description: 'Specialization covering neural networks, deep learning architectures, and practical model development.', tags: ['Deep Learning', 'Neural Networks'], match: '100%', episode: 'CERT 04' },
  { title: 'Generative AI with Large Language Models - Coursera', category: 'Generative AI', description: 'Coursework focused on large language model foundations, adaptation, evaluation, and deployment.', tags: ['GenAI', 'LLMs'], match: '100%', episode: 'CERT 05' },
  { title: 'Develop with Python for AI and Machine Learning - LinkedIn Learning', category: 'Python & Machine Learning', description: 'Applied Python learning for AI workflows, machine learning development, and data-driven applications.', tags: ['Python', 'AI', 'ML'], match: '100%', episode: 'CERT 06' }
];

const CertificationsFolder = () => (
  <>
    <div className="relative bg-[#050505] text-white pt-32 px-6 md:px-12 select-none">
      <div className="relative z-10 max-w-7xl mx-auto"><div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[11px] font-mono uppercase tracking-widest"><span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" /><span className="text-red-500 font-bold">EPISODE 07</span><span className="text-white/40">|</span><span>CERTIFICATIONS</span></div><h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tighter">PROOF OF <span className="text-red-500">CRAFT.</span></h2></div>
    </div>
    <FolderCollection items={certificationItems} sectionId="certifications" watermark="CREDENTIALS" />
  </>
);

export default CertificationsFolder;
