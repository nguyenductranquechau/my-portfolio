/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useInView } from 'motion/react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Linkedin, 
  Mail, 
  ChevronLeft,
  Globe,
  Layers,
  MessageSquare,
  Search,
  Settings,
  ExternalLink,
  Users,
  Zap,
  Target,
  BarChart3,
  ArrowUp
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  image: string;
  gallery?: string[];
  context: string;
  goal: string;
  whatIDid: string;
  crossFunctional: string;
  outcome: string;
  tools: string[];
  challenge: string;
  strategy: string;
  execution: string;
  keyLearning: string;
  accentColor?: string;
}

// --- Data ---

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kimei',
    title: 'Kimei Global',
    category: 'B2B Tech Marketing',
    image: 'https://picsum.photos/seed/kimei/1200/800',
    context: 'Leading Marketing Communications at an IT Outsourcing (ITO) company specializing in scalable e-commerce solutions.',
    goal: 'Drive B2B growth and brand credibility for enterprise clients through strategic marketing and technical storytelling.',
    whatIDid: 'Conducted market research & brand repositioning. Built IMC plans for multi-channel lead generation via outbound email outreach and inbound content.',
    crossFunctional: 'Collaborated with Sales, Product, and HR to align brand positioning and support employer branding.',
    outcome: 'Strengthened brand credibility through case studies and certifications. Led website relaunch & optimization as a key digital storefront.',
    tools: ['HubSpot', 'Apollo', 'Gemini', 'Claude', 'NotebookLM'],
    challenge: 'Need to define target verticals and sharpen USP in a competitive ITO market.',
    strategy: 'Content-led growth focusing on technical storytelling and automated lead nurturing.',
    execution: 'Implemented automated email sequences and AI-powered A/B testing to convert cold leads.',
    keyLearning: 'Technical storytelling is the bridge between complex ITO services and enterprise buyer trust.',
    accentColor: 'var(--color-cyan-vibrant)',
    gallery: [
      'https://picsum.photos/seed/kimei1/800/600',
      'https://picsum.photos/seed/kimei2/800/600',
      'https://picsum.photos/seed/kimei3/800/600'
    ]
  },
  {
    id: 'nimotv',
    title: 'Huya / NimoTV',
    category: 'Livestream Entertainment',
    image: 'https://picsum.photos/seed/nimo/1200/800',
    context: 'Marketing & Livestream Operations Specialist at one of the largest video live-streaming services globally.',
    goal: 'Enhance user retention and monetization through UGC strategies and broadcasting events.',
    whatIDid: 'Managed game operations and executed UGC strategies. Oversaw planning of broadcasting events and promotion activations.',
    crossFunctional: 'Managed external partnerships with game publishers, streamers, KOLs, and media partners (VieOn, Yeah1).',
    outcome: 'Gained >30% donation rate for streamers/idols channels through CSR events. Successfully onboarded new talents.',
    tools: ['UGC Strategy', 'Event Ops', 'Partner Network'],
    challenge: 'Maintaining high engagement in a fast-paced, creator-driven livestream environment.',
    strategy: 'Community-led growth through event activation and creator collaboration.',
    execution: 'Planned and coordinated online/offline events to foster community interaction.',
    keyLearning: 'Real-time engagement is driven by the quality of the creator-viewer relationship.',
    accentColor: 'var(--color-rose-vibrant)',
    gallery: [
      'https://picsum.photos/seed/nimo1/800/600',
      'https://picsum.photos/seed/nimo2/800/600',
      'https://picsum.photos/seed/nimo3/800/600'
    ]
  },
  {
    id: 'garena',
    title: 'Garena Vietnam',
    category: 'eSport Marketing',
    image: 'https://picsum.photos/seed/garena/1200/800',
    context: 'Leading marketing initiatives for FIFA Online 4, one of the most popular sports titles in Vietnam.',
    goal: 'Scale the eSport ecosystem and drive user engagement through seasonal campaigns and tournament activations.',
    whatIDid: 'Developed seasonal content directions, managed domestic and global esports events, and coordinated with international stakeholders.',
    crossFunctional: 'Worked closely with Global HQ, local production teams, and external media partners.',
    outcome: 'Successfully executed major esports tournaments with record-breaking viewership and community participation.',
    tools: ['Esports Ops', 'Content Strategy', 'Stakeholder Mgmt'],
    challenge: 'Bridging the gap between global game updates and local player community expectations.',
    strategy: 'Localized content storytelling combined with high-stakes competitive event planning.',
    execution: 'Managed end-to-end marketing for seasonal updates and major domestic tournaments.',
    keyLearning: 'Community loyalty in esports is built through consistent, high-quality competitive experiences and localized storytelling.',
    accentColor: 'var(--color-emerald-vibrant)',
    gallery: [
      'https://picsum.photos/seed/garena1/800/600',
      'https://picsum.photos/seed/garena2/800/600',
      'https://picsum.photos/seed/garena3/800/600'
    ]
  },
  {
    id: 'codelight',
    title: 'Codelight',
    category: 'Web3 & Recruitment Ecosystem',
    image: 'https://picsum.photos/seed/codelight/1200/800',
    context: 'Marketing Lead for a startup crafting solutions for both Web2 and Web3 evolution, focusing on recruitment platforms.',
    goal: 'Grow recruitment ecosystem platforms (Tscout, HeyDevs) and increase brand awareness.',
    whatIDid: 'Developed comprehensive marketing strategies, detailed roadmaps, and SEM strategies. Managed marketing budget and worked closely with BOD.',
    crossFunctional: 'Directly reported to CEO, leading a marketing team of 5-7 members.',
    outcome: 'Enhanced CVR and brand visibility. Successfully coordinated recruitment fairs and webinars to engage prospective clients.',
    tools: ['ASO', 'SEM', 'IMC', 'Analytics Stack'],
    challenge: 'Rapidly scaling a dual-market (Web2/Web3) platform with limited initial brand presence.',
    strategy: 'Ecosystem activation through partnership solutions and data-driven campaign optimization.',
    execution: 'Initiated and executed partnership solutions aligning with business objectives.',
    keyLearning: 'Ecosystem growth relies on the synergy between product utility and strategic partner networks.',
    accentColor: 'var(--color-violet-vibrant)'
  },
  {
    id: 'tscout',
    title: 'Tscout Platform',
    category: 'Recruitment Tech',
    image: 'https://picsum.photos/seed/tscout/1200/800',
    context: 'Growth marketing for a specialized recruitment platform connecting tech talent with top-tier companies.',
    goal: 'Increase user acquisition and platform stickiness through targeted content and community initiatives.',
    whatIDid: 'Designed and executed user acquisition campaigns. Optimized onboarding flows and community engagement strategies.',
    crossFunctional: 'Worked with Product and Sales teams to align marketing efforts with platform features.',
    outcome: 'Significant growth in active user base and improved retention metrics.',
    tools: ['Growth Hacking', 'Content Marketing', 'Analytics'],
    challenge: 'Building trust in a competitive recruitment market.',
    strategy: 'Value-driven content and community-first growth.',
    execution: 'Launched a series of webinars and technical workshops to engage developers.',
    keyLearning: 'Authentic community engagement is the most powerful growth lever in tech recruitment.',
    accentColor: 'var(--color-cyan-vibrant)'
  },
  {
    id: 'heydevs',
    title: 'HeyDevs Ecosystem',
    category: 'Developer Community',
    image: 'https://picsum.photos/seed/heydevs/1200/800',
    context: 'Building a vibrant ecosystem for developers to learn, connect, and grow their careers.',
    goal: 'Foster a strong developer community and establish HeyDevs as a thought leader in the tech space.',
    whatIDid: 'Curated technical content, managed community forums, and organized developer-focused events.',
    crossFunctional: 'Collaborated with engineering teams to create technical content and documentation.',
    outcome: 'Established a loyal community of developers and increased brand authority.',
    tools: ['Community Mgmt', 'Technical Writing', 'Event Planning'],
    challenge: 'Engaging a highly technical audience with meaningful content.',
    strategy: 'Developer-to-developer storytelling and peer-led learning.',
    execution: 'Organized hackathons and technical AMAs with industry experts.',
    keyLearning: 'Developers value technical depth and peer-to-peer knowledge sharing above all else.',
    accentColor: 'var(--color-violet-vibrant)'
  }
];

const TIMELINE = [
  {
    company: "KIMEI GLOBAL",
    logo: "https://picsum.photos/seed/kimeilogo/100/100",
    role: "Marketing Communication Leader",
    time: "Mar 2025 - Present",
    impact: [
      "Driving brand repositioning and B2B lead generation via automated AI workflows.",
      "Leading website relaunch and technical storytelling for enterprise credibility."
    ]
  },
  {
    company: "CODELIGHT",
    logo: "https://picsum.photos/seed/codelightlogo/100/100",
    role: "Marketing Lead",
    time: "Jun 2023 - Mar 2025",
    impact: [
      "Scaled recruitment ecosystem platforms via integrated IMC and SEM strategies.",
      "Managed 5-7 member team and optimized marketing ROI for Web3 products."
    ]
  },
  {
    company: "HUYA PTE.LTD - NIMOTV",
    logo: "https://picsum.photos/seed/nimologo/100/100",
    role: "Marketing & Livestream Specialist",
    time: "May 2021 - Jun 2023",
    impact: [
      "Executed global UGC strategies and managed high-profile partner networks.",
      "Achieved >30% donation growth through strategic CSR and event activation."
    ]
  },
  {
    company: "GARENA VIETNAM",
    logo: "https://picsum.photos/seed/garenalogo/100/100",
    role: "Junior Marketing Executive",
    time: "Jan 2019 - Apr 2021",
    impact: [
      "Led marketing for FIFA Online 4 VN, handling both global and domestic esports events.",
      "Developed seasonal content directions and managed stakeholder relationships."
    ]
  }
];

// --- Components ---

const Reveal = ({ children, width = "fit-content", delay = 0 }: { children: React.ReactNode, width?: "fit-content" | "100%", delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 0.5, delay: delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const Nav = ({ onHome }: { onHome: () => void }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-6 transition-all duration-300",
      scrolled ? "bg-canvas/80 backdrop-blur-xl border-b border-border-light py-4" : "bg-transparent"
    )}>
      <button onClick={onHome} className="text-lg font-black tracking-tighter uppercase hover:opacity-70 transition-opacity font-heading">
        Quế Châu<span className="text-accent">.</span>
      </button>
      <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-text-meta">
        <a href="#expertise" className="hover:text-accent transition-colors relative group">
          Expertise
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
        </a>
        <a href="#work" className="hover:text-accent transition-colors relative group">
          Work
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
        </a>
        <a href="#contact" className="hover:text-accent transition-colors relative group">
          Contact
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
        </a>
      </div>
    </nav>
  );
};

const CaseStudyPage = ({ study, onBack }: { study: CaseStudy, onBack: () => void }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-24"
    >
      <div className="px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-text-light hover:text-accent mb-12 transition-all"
        >
          <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </button>

        <div className="grid lg:grid-cols-[1fr_400px] gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-accent"></span>
              {study.category}
            </div>
            <h1 className="text-5xl md:text-8xl mb-8 leading-tight font-black tracking-tighter">{study.title}</h1>
            <p className="text-xl text-text-meta leading-relaxed max-w-2xl">{study.context}</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8 pt-4"
          >
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-text-light mb-4">Tools / Channels</div>
              <div className="flex flex-wrap gap-2">
                {study.tools.map(tool => (
                  <span key={tool} className="px-4 py-2 bg-accent-badge text-accent text-[10px] font-bold rounded-xl uppercase tracking-wider border border-accent-light">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="aspect-[21/9] rounded-[40px] overflow-hidden mb-24 border border-border-light shadow-2xl"
        >
          <img src={study.image} alt={study.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-24 mb-32">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">The Challenge</div>
            <h2 className="text-4xl mb-6 font-black tracking-tight">Understanding the problem</h2>
            <p className="text-text-meta text-lg leading-relaxed">{study.challenge}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">The Strategy</div>
            <h2 className="text-4xl mb-6 font-black tracking-tight">Strategic approach</h2>
            <p className="text-text-meta text-lg leading-relaxed">{study.strategy}</p>
          </Reveal>
        </div>
      </div>

      {/* Execution Section - Redesigned for better contrast and UX */}
      <section className="bg-text-main py-32 mb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-accent/5 pointer-events-none"></div>
        <div className="px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-20">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-6">Execution</div>
              <h2 className="text-4xl md:text-5xl text-surface font-black tracking-tighter mb-8 leading-tight">Turning strategy into action.</h2>
              <p className="text-lg text-surface/60 leading-relaxed mb-12">{study.execution}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-12">
              <div className="p-10 rounded-[40px] border border-surface/10 bg-surface/5 hover:bg-surface/10 transition-colors">
                <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-6">What I Did</div>
                <p className="text-surface/80 leading-relaxed">{study.whatIDid}</p>
              </div>
              <div className="p-10 rounded-[40px] border border-surface/10 bg-surface/5 hover:bg-surface/10 transition-colors">
                <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-6">Cross-functional Scope</div>
                <p className="text-surface/80 leading-relaxed">{study.crossFunctional}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        {/* Gallery Section */}
        {study.gallery && (
          <section className="mb-32">
            <div className="mb-12">
              <h2 className="text-4xl font-black tracking-tighter mb-4">Visual Highlights</h2>
              <p className="text-text-meta">A glimpse into the project's visual execution and assets.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {study.gallery.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="aspect-[4/3] rounded-[32px] overflow-hidden border border-border-light shadow-lg group"
                >
                  <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        <div className="grid md:grid-cols-[1fr_400px] gap-24">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">Outcome</div>
            <h2 className="text-4xl mb-6 font-black tracking-tight">Results & Impact</h2>
            <p className="text-2xl text-accent leading-relaxed font-bold tracking-tight">{study.outcome}</p>
          </Reveal>
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-accent-badge p-12 rounded-[40px] border border-accent-light relative group"
          >
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Zap size={20} />
            </div>
            <h2 className="text-2xl mb-6 font-heading font-black tracking-tight">Key Learning</h2>
            <p className="text-base text-text-meta leading-relaxed">{study.keyLearning}</p>
          </motion.section>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [view, setView] = useState<'home' | string>('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative selection:bg-accent selection:text-white bg-canvas min-h-screen">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <Nav onHome={() => setView('home')} />

      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.main 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <section className="section-padding pt-48 lg:pt-64 grid lg:grid-cols-2 gap-24 items-center relative overflow-hidden">
              <div className="absolute top-1/4 -left-24 w-96 h-96 bg-accent/5 blur-[100px] rounded-full"></div>
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <h1 className="text-7xl md:text-9xl mb-10 leading-[0.85] font-black tracking-tighter">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-text-main via-accent to-violet-vibrant">
                      Quế Châu
                    </span>
                    <span className="text-accent">.</span>
                  </h1>
                  <div className="flex items-center gap-4 mb-10">
                    <span className="h-px w-12 bg-accent"></span>
                    <div className="text-xs font-black uppercase tracking-[0.4em] text-accent">
                      Marketing Communication Lead
                    </div>
                  </div>
                  <p className="text-2xl md:text-3xl text-text-bold leading-tight max-w-xl font-heading font-medium tracking-tight">
                    7 years across B2B, B2C, gaming, livestream, recruitment, and e-commerce growth.
                  </p>
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 flex gap-6"
                  >
                    <a href="#work" className="px-8 py-4 bg-text-main text-surface rounded-full font-bold uppercase text-[11px] tracking-widest hover:bg-accent transition-all hover:scale-105 active:scale-95">
                      View Projects
                    </a>
                    <a href="#contact" className="px-8 py-4 border border-border-light rounded-full font-bold uppercase text-[11px] tracking-widest hover:border-accent transition-all hover:text-accent">
                      Let's Talk
                    </a>
                  </motion.div>
                </motion.div>
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-[60px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-border-light shadow-2xl group">
                  <img 
                    src="https://picsum.photos/seed/quechau/800/1000" 
                    alt="Quế Châu" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent-badge rounded-full -z-10 blur-2xl opacity-50"></div>
              </motion.div>
            </section>

            {/* Impact Gallery */}
            <section className="px-6 md:px-12 lg:px-24 xl:px-32 pb-32">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Experience", value: "7 Years", desc: "In tech marketing", color: "var(--color-cyan-vibrant)" },
                  { label: "Markets", value: "B2B + B2C", desc: "Dual-market expertise", color: "var(--color-violet-vibrant)" },
                  { label: "Focus", value: "Ecosystem", desc: "Content, events, growth", color: "var(--color-emerald-vibrant)" },
                  { label: "Sectors", value: "Gaming to SaaS", desc: "Led global campaigns", color: "var(--color-rose-vibrant)" }
                ].map((card, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-10 card-minimal hover:border-accent/20 group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity" style={{ backgroundColor: card.color, filter: 'blur(40px)' }}></div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-text-light mb-6 group-hover:text-accent transition-colors flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: card.color }}></span>
                      {card.label}
                    </div>
                    <div className="text-4xl mb-2 font-heading font-black tracking-tighter">{card.value}</div>
                    <div className="text-sm text-text-meta">{card.desc}</div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* About Me */}
            <section id="about" className="section-padding bg-surface-alt relative overflow-hidden">
              <div className="grid lg:grid-cols-[1fr_450px] gap-20 items-center max-w-7xl mx-auto">
                <div className="relative z-10">
                  <Reveal>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-text-light mb-10 flex items-center gap-4">
                      <span className="w-12 h-px bg-text-light"></span>
                      About Me
                    </div>
                    <h2 className="text-5xl md:text-6xl mb-10 leading-[1.1] font-black tracking-tighter">
                      Strategic Marketer driving <span className="text-accent italic">content-led growth</span> in high-velocity tech.
                    </h2>
                    
                    <div className="grid sm:grid-cols-2 gap-10 mb-12">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-text-light mb-3">Experience</div>
                        <p className="text-lg text-text-bold font-medium">7+ Years in Tech Marketing</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-text-light mb-3">Sectors</div>
                        <p className="text-lg text-text-bold font-medium">B2B SaaS, Gaming, Web3, Livestream</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-text-light mb-3">Education</div>
                        <p className="text-lg text-text-bold font-medium">Bachelor of Marketing</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-text-light mb-3">Focus</div>
                        <p className="text-lg text-text-bold font-medium">IMC, Ecosystems, Event Ops</p>
                      </div>
                    </div>

                    <p className="text-xl text-text-meta leading-relaxed max-w-2xl font-medium">
                      I bridge the gap between complex products and human connection through data-driven strategy and creative storytelling.
                    </p>
                  </Reveal>
                </div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="aspect-[3/4] rounded-[40px] overflow-hidden border border-border-light shadow-2xl relative z-10">
                    <img 
                      src="https://picsum.photos/seed/aboutque/800/1000" 
                      alt="Quế Châu - About" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10"></div>
                  <div className="absolute -top-6 -right-6 w-32 h-32 bg-violet-vibrant/10 rounded-full blur-3xl -z-10"></div>
                </motion.div>
              </div>
            </section>

            {/* Core Expertise */}
            <section id="expertise" className="section-padding">
              <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                  <h2 className="text-5xl mb-6 font-black tracking-tighter">Core Expertise</h2>
                  <p className="text-text-meta text-lg">Strategic pillars of my marketing approach.</p>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-text-light">
                  06 Pillars of Excellence
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { title: "Integrated Marketing Communications", icon: Layers, color: "var(--color-cyan-vibrant)" },
                  { title: "Content & Community Growth", icon: MessageSquare, color: "var(--color-violet-vibrant)" },
                  { title: "Event / Webinar / Ecosystem Activation", icon: Globe, color: "var(--color-emerald-vibrant)" },
                  { title: "Partnership & KOL / Creator Collaboration", icon: Users, color: "var(--color-accent)" },
                  { title: "Brand Positioning & Market Research", icon: Search, color: "var(--color-rose-vibrant)" },
                  { title: "Performance Optimization & Automation", icon: Settings, color: "var(--color-text-main)" }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-surface p-12 card-minimal flex flex-col gap-8 hover:border-accent/30 group cursor-default"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-canvas flex items-center justify-center group-hover:scale-110 transition-transform duration-500" style={{ color: item.color }}>
                      <item.icon size={28} />
                    </div>
                    <h3 className="text-2xl leading-tight font-heading font-black tracking-tight">{item.title}</h3>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Featured Case Studies */}
            <section id="work" className="section-padding bg-surface-alt">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
                <div>
                  <h2 className="text-5xl mb-6 font-black tracking-tighter">Featured Case Studies</h2>
                  <p className="text-text-meta text-lg">Selected works demonstrating strategic impact.</p>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-text-light">
                  Selected Work 2021—2025
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                {CASE_STUDIES.slice(0, 3).map((study, i) => (
                  <motion.div 
                    key={study.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setView(study.id)}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-[4/3] rounded-[40px] overflow-hidden mb-8 relative border border-border-light shadow-lg">
                      <img 
                        src={study.image} 
                        alt={study.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-text-main/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                        <div className="text-surface font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
                          View Project <ArrowUpRight size={14} />
                        </div>
                      </div>
                    </div>
                    <div className="px-4">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-text-light mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: study.accentColor || 'var(--color-accent)' }}></span>
                        {study.category}
                      </div>
                      <h3 className="text-3xl group-hover:text-accent transition-colors font-heading font-black tracking-tight">{study.title}</h3>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* More Projects Section */}
              <div className="border-t border-border-light pt-20">
                <div className="flex justify-between items-center mb-12">
                  <h3 className="text-2xl font-black tracking-tight uppercase text-text-light">More Projects</h3>
                  <div className="h-px flex-1 bg-border-light mx-8 hidden md:block"></div>
                </div>
                
                <div className="space-y-4">
                  {CASE_STUDIES.slice(3).map((study, i) => (
                    <motion.div 
                      key={study.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setView(study.id)}
                      className="group cursor-pointer grid md:grid-cols-[1fr_auto] items-center p-8 rounded-3xl hover:bg-canvas transition-all border border-transparent hover:border-border-light"
                    >
                      <div className="flex items-center gap-8">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-border-light grayscale group-hover:grayscale-0 transition-all shrink-0">
                          <img src={study.image} alt={study.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-text-light mb-1 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: study.accentColor || 'var(--color-accent)' }}></span>
                            {study.category}
                          </div>
                          <h4 className="text-2xl font-heading font-black tracking-tight group-hover:text-accent transition-colors mb-2">{study.title}</h4>
                          <p className="text-sm text-text-meta max-w-xl line-clamp-1 group-hover:line-clamp-none transition-all">{study.context}</p>
                        </div>
                      </div>
                      <div className="hidden md:flex items-center gap-4 text-text-light group-hover:text-accent transition-colors">
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View Details</span>
                        <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Visual Highlights Gallery - Home */}
            <section className="section-padding bg-surface-alt overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
                <div className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                  <div>
                    <h2 className="text-5xl mb-6 font-black tracking-tighter">Visual Highlights</h2>
                    <p className="text-text-meta text-lg">A creative look into campaign assets and event activations.</p>
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-text-light">
                    Visual Archive 2021—2025
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                  {[
                    { src: 'https://picsum.photos/seed/event1/800/800', size: 'col-span-1 row-span-1' },
                    { src: 'https://picsum.photos/seed/event2/800/1200', size: 'col-span-1 row-span-2' },
                    { src: 'https://picsum.photos/seed/event3/800/800', size: 'col-span-1 row-span-1' },
                    { src: 'https://picsum.photos/seed/event4/1200/800', size: 'col-span-2 row-span-1' },
                    { src: 'https://picsum.photos/seed/event5/800/800', size: 'col-span-1 row-span-1' },
                    { src: 'https://picsum.photos/seed/event6/800/800', size: 'col-span-1 row-span-1' },
                  ].map((img, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={cn("rounded-3xl overflow-hidden border border-border-light shadow-lg group relative", img.size)}
                    >
                      <img src={img.src} alt={`Highlight ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Timeline */}
            <section className="section-padding">
              <div className="mb-20">
                <h2 className="text-5xl mb-6 font-black tracking-tighter">Experience</h2>
                <p className="text-text-meta text-lg">A timeline of growth and impact.</p>
              </div>
              <div className="space-y-16 relative">
                <div className="absolute left-0 md:left-[150px] top-0 bottom-0 w-px bg-border-light"></div>
                {TIMELINE.map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-[300px_1fr] gap-12 relative"
                  >
                    <div className="md:text-right pr-12 flex flex-col md:items-end gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border border-border-light bg-surface p-2 flex items-center justify-center shadow-sm">
                        <img src={item.logo} alt={item.company} className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-widest text-accent mb-2">{item.time}</div>
                        <h3 className="text-2xl font-heading font-black tracking-tight">{item.company}</h3>
                        <div className="text-sm text-text-meta font-bold mt-1">{item.role}</div>
                      </div>
                    </div>
                    <div className="absolute left-0 md:left-[150px] top-8 w-3 h-3 rounded-full bg-accent -translate-x-1.5 border-4 border-canvas"></div>
                    <ul className="space-y-6 pt-4">
                      {item.impact.map((line, j) => (
                        <li key={j} className="flex gap-6 text-text-bold text-lg leading-relaxed group">
                          <span className="text-accent mt-2 group-hover:scale-150 transition-transform">•</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Toolkit */}
            <section className="section-padding bg-canvas relative overflow-hidden">
              <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                  <h2 className="text-5xl mb-6 font-black tracking-tighter">Toolkit & Ways of Working</h2>
                  <p className="text-text-meta text-lg max-w-2xl">
                    Operating at the intersection of strategy and execution. I leverage a modern stack to automate the mundane and amplify the creative.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { 
                      title: "Strategy", 
                      desc: "Defining the 'Why' and 'How' through deep market insights and clear positioning.",
                      items: ["Positioning", "Market Research", "Campaign Planning"], 
                      icon: Target,
                      color: "var(--color-cyan-vibrant)"
                    },
                    { 
                      title: "Channels", 
                      desc: "Multi-touchpoint engagement across digital and physical ecosystems.",
                      items: ["Content", "Email", "LinkedIn", "Webinar", "Partnership"], 
                      icon: Globe,
                      color: "var(--color-violet-vibrant)"
                    },
                    { 
                      title: "Ops", 
                      desc: "Building scalable systems that turn strategy into repeatable growth.",
                      items: ["Automation", "Reporting", "CRM Workflows", "A/B Testing"], 
                      icon: Settings,
                      color: "var(--color-emerald-vibrant)"
                    },
                    { 
                      title: "Tools", 
                      desc: "Leveraging AI and industry-leading platforms for maximum impact.",
                      items: ["HubSpot", "Apollo", "ChatGPT", "Claude", "NotebookLM"], 
                      icon: Zap,
                      color: "var(--color-rose-vibrant)"
                    }
                  ].map((group, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-10 card-minimal hover:border-accent/20 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-canvas border border-border-light flex items-center justify-center mb-8 group-hover:scale-110 transition-transform" style={{ color: group.color }}>
                        <group.icon size={24} />
                      </div>
                      <h3 className="text-2xl font-heading font-black tracking-tight mb-4">{group.title}</h3>
                      <p className="text-sm text-text-meta mb-8 leading-relaxed">{group.desc}</p>
                      <ul className="space-y-3">
                        {group.items.map(item => (
                          <li key={item} className="text-xs font-bold uppercase tracking-widest text-text-light flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: group.color }}></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Personal Brand / Contact */}
            <section id="contact" className="section-padding bg-canvas">
              <div className="grid lg:grid-cols-2 gap-32">
                <div>
                  <Reveal>
                    <h2 className="text-5xl mb-10 font-black tracking-tighter">What I believe about tech marketing</h2>
                    <blockquote className="text-3xl text-text-bold leading-relaxed border-l-8 border-accent pl-10 mb-16 font-heading font-black tracking-tight italic relative">
                      <span className="absolute -top-8 -left-4 text-9xl text-accent/10 font-serif">"</span>
                      Marketing in tech isn't just about features; it's about building an ecosystem where value is co-created with partners and validated by community trust.
                    </blockquote>
                    <div className="space-y-8">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-text-light flex items-center gap-4">
                        <span className="w-8 h-px bg-text-light"></span>
                        Recent Insights
                      </div>
                      {[
                        "Content-led growth in B2B ITO",
                        "The future of livestream monetization",
                        "AI-powered marketing automation"
                      ].map(post => (
                        <motion.div 
                          key={post} 
                          whileHover={{ x: 10 }}
                          className="flex items-center justify-between py-6 border-b border-border-light hover:text-accent cursor-pointer transition-all group"
                        >
                          <span className="text-lg font-bold tracking-tight">{post}</span>
                          <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-all" />
                        </motion.div>
                      ))}
                    </div>
                  </Reveal>
                </div>
                <div className="relative">
                  <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="card-minimal p-16 rounded-[60px] sticky top-32"
                  >
                    <h2 className="text-5xl mb-12 font-black tracking-tighter">Let's connect</h2>
                    <div className="space-y-10">
                      <a href="mailto:quechau265@gmail.com" className="flex items-center gap-6 group">
                        <div className="w-16 h-16 rounded-2xl bg-text-main text-surface flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-500 shadow-lg">
                          <Mail size={24} />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-text-light mb-1">Email</div>
                          <div className="text-xl font-black tracking-tight">quechau265@gmail.com</div>
                        </div>
                      </a>
                      <a href="https://linkedin.com/in/quechau" target="_blank" className="flex items-center gap-6 group">
                        <div className="w-16 h-16 rounded-2xl bg-text-main text-surface flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-500 shadow-lg">
                          <Linkedin size={24} />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-text-light mb-1">LinkedIn</div>
                          <div className="text-xl font-black tracking-tight">linkedin.com/in/quechau</div>
                        </div>
                      </a>
                    </div>
                    <button className="w-full mt-16 py-6 bg-accent text-white rounded-full font-black uppercase text-[11px] tracking-[0.2em] hover:bg-accent-hover transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-accent/20">
                      Download Full Resume
                    </button>
                  </motion.div>
                </div>
              </div>
            </section>

            <footer className="px-6 md:px-12 lg:px-24 py-20 text-[11px] font-bold uppercase tracking-widest text-text-light text-center bg-canvas border-t border-border-light">
              <div className="mb-8 flex justify-center gap-8">
                <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-accent transition-colors">Twitter</a>
                <a href="#" className="hover:text-accent transition-colors">Behance</a>
              </div>
              © 2026 Quế Châu. Strategic Minimalism in Marketing.
            </footer>
          </motion.main>
        ) : (
          <CaseStudyPage 
            study={CASE_STUDIES.find(s => s.id === view)!} 
            onBack={() => setView('home')} 
          />
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-14 h-14 bg-text-main text-surface rounded-full flex items-center justify-center shadow-2xl z-[70] hover:bg-accent transition-colors"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

