import React, { useState, useEffect, useRef, useMemo } from 'react';
import { PROJECTS, EXPERIENCES, SKILLS, SOCIAL_LINKS, PROFILE_IMAGE } from './constants';
import MagicCanvas from './components/MagicCanvas';
import { geminiService } from './services/geminiService';

const FloatingNodes: React.FC = () => {
  const nodes = useMemo(() => Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 2,
    delay: `${Math.random() * 10}s`,
    duration: `${Math.random() * 20 + 15}s`
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[0] overflow-hidden">
      {nodes.map(node => (
        <div 
          key={node.id}
          className="absolute rounded-full bg-[#d4af37] opacity-20 floating-node"
          style={{
            left: node.left,
            top: node.top,
            width: `${node.size}px`,
            height: `${node.size}px`,
            animationDelay: node.delay,
            animationDuration: node.duration,
            boxShadow: '0 0 10px rgba(212, 175, 55, 0.4)'
          }}
        />
      ))}
    </div>
  );
};

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      if (ringRef.current) {
        ringRef.current.animate(
          { transform: `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)` },
          { duration: 600, fill: 'forwards', easing: 'cubic-bezier(0.19, 1, 0.22, 1)' }
        );
      }
      const aura = document.getElementById('mouse-aura');
      if (aura) {
        aura.style.left = `${clientX}px`;
        aura.style.top = `${clientY}px`;
      }
    };
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('a, button, .interactive, .skill-pill'));
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div 
        ref={ringRef} 
        className="cursor-ring" 
        style={{ 
          width: isHovering ? '90px' : '40px', 
          height: isHovering ? '90px' : '40px',
          backgroundColor: isHovering ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
          borderColor: isHovering ? '#d4af37' : 'rgba(212, 175, 55, 0.3)'
        }} 
      />
    </>
  );
};

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (winScroll / height) * 100;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = progress + '%';
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['about', 'projects', 'experience', 'contact'];

  return (
    <>
      <nav className={`fixed top-0 w-full z-[150] transition-all duration-700 ${scrolled ? 'py-4 glass-card shadow-[0_10px_40px_rgba(0,0,0,0.5)]' : 'py-8 lg:py-12'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex justify-between items-center">
          <a href="#" className="flex flex-col group relative z-[160]">
            <span className="text-xl lg:text-3xl font-black tracking-tighter text-[#d4af37] uppercase group-hover:tracking-[0.15em] transition-all">AYUSHMAN</span>
            <span className="text-[6px] lg:text-[8px] font-black tracking-[0.5em] text-zinc-400 uppercase">Lead Architect // Strategist</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-16 text-[10px] font-black tracking-[0.4em] uppercase">
            {navLinks.map(l => (
              <a key={l} href={`#${l}`} className="text-zinc-300 hover:text-white transition-all hover:scale-110 active:scale-90">{l}</a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" className="hidden sm:block gold-shimmer-btn text-black px-10 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:scale-110 transition-all shadow-lg animate-connect-pulse-gold">Connect</a>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 z-[200]"
              aria-label="Toggle Menu"
            >
              <span className={`w-8 h-0.5 bg-[#d4af37] transition-all duration-500 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-8 h-0.5 bg-[#d4af37] transition-all duration-500 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-8 h-0.5 bg-[#d4af37] transition-all duration-500 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div className={`fixed inset-0 z-[140] bg-[#050505] transition-all duration-700 flex flex-col justify-center items-center ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,var(--accent-gold)_0%,transparent_70%)]"></div>
        </div>
        
        <div className="flex flex-col gap-8 text-center relative z-10">
          {navLinks.map((l, idx) => (
            <a 
              key={l} 
              href={`#${l}`} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-5xl font-serif italic text-white hover:text-[#d4af37] transition-all transform hover:scale-110"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}
          <div className="mt-12 flex flex-col gap-6">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" className="gold-shimmer-btn text-black px-12 py-5 rounded-full text-[13px] font-black uppercase tracking-widest animate-connect-pulse-gold shadow-2xl">Connect on LinkedIn</a>
            <span className="text-zinc-400 text-[8px] font-black tracking-[0.5em] uppercase">Ayushman Kumar Mantri // V.8.3</span>
          </div>
        </div>
      </div>
    </>
  );
};

const App: React.FC = () => {
  const [dailyInsight, setDailyInsight] = useState("Initializing neural cortex...");
  const [isRefreshingInsight, setIsRefreshingInsight] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { 
        if (e.isIntersecting) {
          e.target.classList.add('active');
          // Once active, we don't need to observe it anymore
          observer.unobserve(e.target);
        }
      });
    }, { 
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      setMousePos({ x: x * 50, y: y * 50 });

      const grid = document.getElementById('bg-grid');
      if (grid) {
        grid.style.transform = `perspective(1000px) rotateX(${60 + y * 15}deg) rotateZ(${x * 8}deg) translateY(-20%) translateZ(${y * 30}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    fetchInsight();
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const fetchInsight = async () => {
    setIsRefreshingInsight(true);
    const newInsight = await geminiService.getDailyInsight();
    setDailyInsight(newInsight);
    setIsRefreshingInsight(false);
  };

  return (
    <div className="relative min-h-screen bg-[#050505]">
      <CustomCursor />
      <FloatingNodes />
      <Navbar />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 lg:px-10 relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]">
          <div className="reveal active max-w-7xl w-full">
            <span className="text-[#d4af37] font-black lg:tracking-[1em] tracking-[0.4em] uppercase text-[9px] lg:text-[11px] mb-8 lg:mb-12 block animate-pulse">System Online // Master Architect</span>
            <h1 className="font-serif leading-[0.9] tracking-tighter mb-16 lg:mb-24">
              <span className="block text-[clamp(3rem,15vw,16rem)] text-shimmer-gold transition-transform duration-[1.5s] ease-out pb-4" style={{ transform: `translate3d(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px, 0)` }}>
                Ayushman
              </span>
              <span className="block italic text-[clamp(2rem,11vw,12rem)] text-white opacity-40 transition-transform duration-[2s] ease-out" style={{ transform: `translate3d(${mousePos.x * -1.5}px, ${mousePos.y * -1.5}px, 0)` }}>
                Kumar Mantri
              </span>
            </h1>
            <p className="text-zinc-300 text-lg md:text-2xl lg:text-4xl font-light italic leading-relaxed max-w-3xl mx-auto mb-16 lg:mb-20 px-4">
              "Fusing <span className="text-white border-b-2 border-[#d4af37]">absolute complexity</span> with <br /> high-end, obsidian-sharp <span className="text-[#d4af37]">aesthetics</span>."
            </p>
            <div className="flex gap-6 lg:gap-10 justify-center">
              <a href="#projects" className="group relative gold-shimmer-btn text-black px-12 lg:px-20 py-4 lg:py-6 rounded-full font-black text-[10px] lg:text-[12px] tracking-[0.4em] lg:tracking-[0.5em] uppercase hover:scale-110 active:scale-95 transition-all shadow-[0_20px_60px_rgba(212,175,55,0.5)] overflow-hidden">
                <span className="relative z-10">Archive V.1</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 lg:py-60 px-6 lg:px-10 max-w-7xl mx-auto relative z-20">
          <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
            <div className="reveal relative">
              <div 
                className="relative w-full max-w-md mx-auto lg:mx-0 transition-transform duration-[2s] ease-out"
                style={{ transform: `rotateY(${mousePos.x * 0.2}deg) rotateX(${mousePos.y * -0.2}deg)` }}
              >
                <div className="holographic-frame aspect-[3/4] rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden border-2 lg:border-4 border-[#d4af37]/20 shadow-[0_40px_80px_-20px_rgba(0,0,0,1)] bg-zinc-900 group">
                  <img src={PROFILE_IMAGE} alt="Ayushman" className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[2s] scale-105" />
                </div>
                
                {/* Dynamic Quote Card */}
                <div className="absolute -bottom-10 -right-4 lg:-bottom-16 lg:-right-16 w-full lg:w-[120%] glass-card p-6 lg:p-12 rounded-[2rem] lg:rounded-[3rem] shadow-[0_30px_60px_rgba(212,175,55,0.2)] border-2 border-[#d4af37]/50 z-20 backdrop-blur-3xl group hover:translate-y-[-10px] transition-all">
                  <div className="flex items-center gap-3 lg:gap-5 mb-4 lg:mb-8">
                    <div className="w-2 h-2 lg:w-3 lg:h-3 bg-[#d4af37] rounded-full animate-ping"></div>
                    <span className="text-[8px] lg:text-[11px] font-black tracking-[0.4em] lg:tracking-[0.6em] text-[#d4af37] uppercase">Neural Sync Active</span>
                    <button onClick={fetchInsight} className="ml-auto text-[#d4af37] hover:scale-125 transition-transform">
                      <svg className={`w-4 h-4 lg:w-5 lg:h-5 ${isRefreshingInsight ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                    </button>
                  </div>
                  <p className="text-lg lg:text-2xl font-serif italic text-white leading-relaxed">"{dailyInsight}"</p>
                </div>
              </div>
            </div>

            <div className="reveal lg:pl-20 mt-16 lg:mt-0">
              <span className="text-[#d4af37] font-black tracking-[0.8em] lg:tracking-[1em] uppercase text-[10px] lg:text-[12px] mb-8 lg:mb-12 block opacity-80 text-center lg:text-left">Identity Matrix // V.7.5</span>
              <h2 className="text-5xl lg:text-[8vw] font-serif tracking-tighter text-white leading-none mb-10 lg:mb-14 text-center lg:text-left">
                Architect of <br /> <span className="text-white/20 italic">Intelligence.</span>
              </h2>
              <p className="text-zinc-300 text-xl lg:text-2xl leading-relaxed font-light mb-12 lg:mb-20 max-w-xl text-center lg:text-left mx-auto lg:mx-0">
                I forge <span className="text-white font-bold underline decoration-[#d4af37] underline-offset-[12px]">interfaces</span> that bridge abstract machine logic and visceral human intuition.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-6 pt-6 lg:pt-10">
                {SKILLS.map((s, idx) => (
                  <div 
                    key={s} 
                    className="skill-pill reveal px-6 lg:px-12 py-3 lg:py-6 rounded-full border-2 border-white/20 bg-white/[0.05] hover:bg-[#d4af37] hover:text-black hover:border-transparent transition-all duration-500 cursor-default text-[9px] lg:text-[12px] font-black uppercase tracking-widest shadow-xl text-white"
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 lg:py-60 px-6 lg:px-10 border-t border-white/10 bg-[#030303] relative z-20">
          <div className="max-w-7xl mx-auto">
            <div className="reveal mb-24 lg:mb-40 text-center lg:text-left flex flex-col items-center lg:items-start">
              <span className="text-[#d4af37] font-bold tracking-[0.6em] lg:tracking-[0.8em] uppercase text-[10px] lg:text-[12px] mb-6 lg:mb-8 block opacity-60">Portfolio Archive</span>
              <h2 className="text-5xl lg:text-[9vw] font-serif tracking-tighter leading-none text-center lg:text-left text-white">Selected <br /> <span className="italic text-white/10">Works.</span></h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 lg:gap-y-80 gap-x-12 lg:gap-x-32">
              {PROJECTS.map((p, idx) => (
                <div key={idx} className="reveal group" style={{ transitionDelay: `${idx * 150}ms` }}>
                  <a href={p.link} target="_blank" className="block relative">
                    <div className="holographic-frame aspect-[16/10] bg-zinc-950 rounded-[2rem] lg:rounded-[4rem] overflow-hidden mb-8 lg:mb-16 shadow-[0_40px_80px_-20px_rgba(0,0,0,1)] transition-all duration-1000 group-hover:scale-105 group-hover:rotate-2 border border-white/5">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[2s] scale-110" />
                    </div>
                    <div className="px-4 lg:px-10 space-y-6 lg:space-y-12">
                      <div className="flex flex-wrap gap-2 lg:gap-4">
                        {p.tags.map(t => (
                          <span key={t} className="text-[8px] lg:text-[10px] font-bold uppercase tracking-[0.3em] lg:tracking-[0.5em] text-zinc-300 border border-white/20 px-4 lg:px-6 py-1.5 lg:py-2 rounded-full group-hover:text-[#d4af37] transition-colors">{t}</span>
                        ))}
                      </div>
                      <div>
                        <span className="text-[#d4af37] font-black tracking-[0.6em] lg:tracking-[1em] uppercase text-[9px] lg:text-[11px] mb-4 lg:mb-6 block group-hover:translate-x-4 transition-transform">{p.category}</span>
                        <h3 className="text-4xl lg:text-7xl font-serif text-white tracking-tighter leading-none mb-6 lg:mb-12 group-hover:text-[#d4af37] transition-all">{p.title}</h3>
                        <p className="text-zinc-400 text-lg lg:text-2xl font-light italic leading-relaxed max-w-xl group-hover:text-zinc-100 transition-all">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-32 lg:py-60 px-6 lg:px-10 border-t border-white/10 relative bg-black z-20">
          <div className="max-w-7xl mx-auto">
            <div className="reveal mb-24 lg:mb-40">
              <span className="text-[#d4af37] font-bold tracking-[0.6em] lg:tracking-[0.8em] uppercase text-[10px] lg:text-[12px] mb-6 lg:mb-8 block opacity-60 text-center lg:text-left">The Pedigree</span>
              <h2 className="text-5xl lg:text-[9vw] font-serif tracking-tighter text-white leading-none text-center lg:text-left">Career <br /> <span className="italic text-white/10">Timeline.</span></h2>
            </div>
            
            <div className="relative border-l border-white/20 ml-2 lg:ml-0 space-y-32 lg:space-y-64">
              {EXPERIENCES.map((exp, idx) => (
                <div key={idx} className="reveal relative pl-8 lg:pl-40 group">
                  <div className="absolute left-[-5px] lg:left-[-9px] top-4 lg:top-6 w-2.5 h-2.5 lg:w-4 lg:h-4 rounded-full bg-black border-2 lg:border-4 border-[#d4af37] group-hover:scale-150 group-hover:shadow-[0_0_30px_#d4af37] transition-all duration-700"></div>
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
                    <div className="lg:col-span-5">
                      <span className="text-[#d4af37] font-black uppercase text-[10px] lg:text-[12px] tracking-[0.6em] lg:tracking-[1em] mb-4 lg:mb-6 block">{exp.company}</span>
                      <h3 className="text-3xl lg:text-6xl font-serif text-white tracking-tighter leading-none group-hover:text-[#d4af37] transition-all">{exp.role}</h3>
                      <p className="text-zinc-500 font-mono text-[9px] lg:text-[11px] mt-6 lg:mt-12 tracking-[0.4em] lg:tracking-[0.6em] uppercase">{exp.period}</p>
                    </div>
                    <div className="lg:col-span-7 pt-2 lg:pt-6">
                      <p className="text-zinc-300 text-lg lg:text-2xl font-light italic leading-relaxed max-w-2xl group-hover:text-white transition-all">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <MagicCanvas />

        {/* Contact Section */}
        <section id="contact" className="py-32 lg:py-60 px-6 lg:px-10 border-t border-white/10 relative overflow-hidden bg-[radial-gradient(circle_at_bottom,rgba(212,175,55,0.1)_0%,transparent_50%)] z-20">
          <div className="max-w-7xl mx-auto text-center reveal">
            <h2 className="text-7xl md:text-[18vw] font-serif tracking-tighter leading-none mb-24 lg:mb-40 italic text-white/5">Connect.</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-5xl mx-auto mb-32 lg:mb-60">
              {[
                { label: 'Secure Email', color: '#ea4335', icon: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z', link: SOCIAL_LINKS.email },
                { label: 'LinkedIn', color: '#0077b5', icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a2.7 2.7 0 0 0-2.7-2.7c-1.2 0-2 .7-2.3 1.3h-.1V10h-2.5v8.5h2.5v-4.2c0-.2 0-.5.1-.7.2-.4.6-.9 1.3-.9.9 0 1.2.7 1.2 1.7v4.1h2.5M6.7 8.9c.9 0 1.4-.6 1.4-1.3 0-.8-.5-1.4-1.4-1.4-.9 0-1.4.6-1.4 1.4 0 .7.5 1.3 1.4 1.3m1.2 9.6V10H5.5v8.5h2.4z', link: SOCIAL_LINKS.linkedin },
                { label: 'Source Vault', color: '#ffffff', icon: 'M12 .3a12.1 12.1 0 0 0-3.8 23.6c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.3-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12.1 12.1 0 0 0 12 .3z', link: SOCIAL_LINKS.github },
                { label: 'Blue Sky', color: '#1da1f2', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z', link: SOCIAL_LINKS.twitter }
              ].map(s => (
                <a key={s.label} href={s.link} target="_blank" className="group flex flex-col items-center gap-6 lg:gap-10 opacity-40 hover:opacity-100 transition-all duration-700">
                  <div 
                    className="w-20 h-20 lg:w-32 lg:h-32 flex items-center justify-center rounded-[2rem] lg:rounded-[3.5rem] bg-white/[0.05] border-2 border-white/10 transition-all group-hover:scale-110 shadow-2xl kinetic-logo"
                  >
                    <svg className="w-8 h-8 lg:w-12 lg:h-12 transition-all group-hover:scale-125" fill="currentColor" style={{ color: s.color }} viewBox="0 0 24 24"><path d={s.icon}/></svg>
                  </div>
                  <span className="text-[8px] lg:text-[11px] font-black tracking-[0.5em] lg:tracking-[0.8em] uppercase text-zinc-400 group-hover:text-white transition-colors text-center">{s.label}</span>
                </a>
              ))}
            </div>
            <div className="mt-20 lg:mt-40 inline-block px-10 lg:px-16 py-4 lg:py-6 bg-white/[0.03] rounded-full backdrop-blur-3xl border border-white/10">
              <span className="text-[10px] lg:text-[12px] font-black uppercase tracking-[1em] lg:tracking-[1.5em] text-[#d4af37]">STABLE_CORE_V.8.4</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 lg:py-32 text-center opacity-30 border-t border-white/10 relative z-20">
        <div className="flex flex-col gap-8 lg:gap-10 px-6">
          <p className="text-[10px] lg:text-[12px] text-zinc-400 uppercase tracking-[1em] lg:tracking-[1.5em] leading-relaxed">AYUSHMAN KUMAR MANTRI // ARCHITECT // {new Date().getFullYear()}</p>
          <div className="flex justify-center gap-6 lg:gap-10 opacity-40">
            <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#d4af37]"></div>
            <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#ea4335]"></div>
            <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#1da1f2]"></div>
            <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#0077b5]"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;