import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, MessageCircle, MapPin, Mail, Phone, ExternalLink, Code2, Smartphone, Palette, TerminalSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = ["Home", "About", "Projects", "Services", "Contact"];

const projects = [
  {
    title: "Weather Checker Web Application",
    desc: "Developed a fully interactive weather dashboard utilizing JavaScript, RESTful API Design and asynchronous data fetching, leading to a 100% reduction in page reloads.",
    image: "/project3.png",
    tags: ["HTML", "CSS", "JavaScript", "REST APIs"]
  },
  {
    title: "Library Management System",
    desc: "Engineered a library management system utilizing Java, AWT, and Swing for the UI and SQL for the database, streamlining book checkout processes.",
    image: "/project1.png",
    tags: ["Java", "AWT", "Swing", "MySQL"]
  }
];

const services = [
  {
    icon: Code2,
    title: "AI and Machine Learning",
    desc: "IBM Internship focusing on Generative AI tools and Prompt Engineering, leading to a 20% improvement in content generation speed.",
    tags: ["Generative AI", "Prompt Engineering", "watsonx"]
  },
  {
    icon: Smartphone,
    title: "Web Development",
    desc: "Experience in building responsive and interactive web applications using modern technologies like ReactJS and JavaScript.",
    tags: ["ReactJS", "Responsive Design", "JavaScript"]
  },
  {
    icon: Palette,
    title: "Technology Consulting",
    desc: "Deloitte simulation mapping out technology infrastructure and identifying key areas for improvement in project plans.",
    tags: ["Infrastructure Mapping", "Technical Writing", "Project Planning"]
  }
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("Home");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#080103] flex items-center justify-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <div className="w-64 h-64 border border-primary/20 rounded-[2rem] p-8 glass-card flex flex-col items-center justify-center">
            <div className="relative w-16 h-16 mb-6">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-t-2 border-primary border-r-2"
              />
              <div className="absolute inset-2 rounded-full border border-primary/30" />
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-primary tracking-widest font-sans font-medium text-sm uppercase mb-2"
            >
              Welcome
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-muted-foreground text-xs font-mono"
            >
              SYSTEM READY
            </motion.p>
          </div>
        </motion.div>
        
        {/* Background ambient glow for loader */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-nav rounded-full px-2 py-2 w-max">
        <ul className="flex items-center space-x-1 sm:space-x-2">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item)}
                className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2
                  ${activeSection === item 
                    ? 'bg-primary/20 text-primary shadow-[0_0_15px_rgba(244,63,94,0.3)] border border-primary/30' 
                    : 'text-foreground/70 hover:text-foreground hover:bg-white/5 border border-transparent'
                  }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Floating Name */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4">
        <div className="p-3 glass-nav rounded-2xl mb-2">
          <TerminalSquare className="w-8 h-8 text-foreground" />
        </div>
        <p className="font-sans font-bold tracking-wider vertical-text text-xl" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)'}}>
          @BHUMIKA_CODES
        </p>
      </div>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-40">
        
        {/* Hero Section */}
        <section id="home" className="min-h-[80vh] flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Available for opportunities
              </div>
              <h1 className="text-5xl sm:text-7xl font-serif font-bold text-foreground">
                Hi, I'm Bhumika
              </h1>
              <h2 className="text-3xl sm:text-4xl font-sans font-semibold text-primary">
                Computer Applications Graduate
              </h2>
              <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
                Specializing in Web Development, AI, and Software Engineering. I build efficient, responsive, and data-driven applications that solve real-world problems.
              </p>
              
              <div className="flex items-center gap-4 text-sm text-foreground/80 pt-2">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Gurugram, Haryana</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500" /> Open to Roles</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-6">
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg shadow-[0_0_20px_rgba(244,63,94,0.4)] transition-all hover:scale-105">
                  Contact Me <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" className="rounded-full px-8 py-6 text-lg border-primary/30 hover:bg-primary/10 transition-all">
                  Download Resume
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-12">
                <span className="text-sm font-medium text-muted-foreground">Find me on:</span>
                <div className="flex gap-4">
                  <a href="#" className="text-foreground/70 hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
                  <a href="#" className="text-foreground/70 hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="text-foreground/70 hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="relative z-10 glass-card p-4 rounded-[2rem] border border-primary/20 shadow-[0_0_40px_rgba(244,63,94,0.15)]">
                <img src="/profile.jpg" alt="Bhumika" className="w-full rounded-[1.5rem] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-background border border-primary/30 p-4 rounded-2xl shadow-xl z-20">
                <p className="font-serif font-bold text-2xl text-primary">MCA</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Candidate 2025</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-sm font-sans font-bold tracking-[0.2em] text-primary uppercase">About Me</h2>
              <h3 className="text-4xl font-serif font-bold">Bridging Software & Intelligence</h3>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  I'm Bhumika, a Master of Computer Applications student at Gurugram University with a strong foundation in Web Development and AI.
                </p>
                <p>
                  During my internships at IBM and Deloitte, I've honed my skills in Generative AI, Prompt Engineering, and Technology Consulting. I'm passionate about building responsive interfaces and data-driven systems.
                </p>
                <div className="pt-4">
                  <p className="font-semibold text-foreground mb-3">Core Technical Skills:</p>
                  <ul className="grid grid-cols-2 gap-y-2">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Python & Java</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> ReactJS & JavaScript</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> HTML & CSS</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> SQL & DBMS</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Data Structures</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Git & GitHub</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative glass-card p-4 rounded-[2rem] border border-primary/20 rotate-3 transition-transform hover:rotate-0 duration-500">
                <div className="absolute -top-4 -left-4 w-12 h-6 bg-[#3f111a] -rotate-12 shadow-md z-10" />
                <div className="absolute -bottom-4 -right-4 w-12 h-6 bg-[#3f111a] -rotate-12 shadow-md z-10" />
                <img src="/profile.jpg" alt="Bhumika" className="w-full rounded-[1.5rem] object-cover" />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-sans font-bold tracking-[0.2em] text-foreground/60 uppercase mb-4">Projects</h2>
            <h3 className="text-4xl font-serif font-bold text-primary mb-6 text-glow">Featured Work</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A showcase of my recent projects demonstrating expertise in full-stack development, modern frameworks, and creative problem-solving.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-[1.5rem] overflow-hidden group"
              >
                <div className="h-48 overflow-hidden bg-white/5 relative p-4">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150508] to-transparent z-10 opacity-60" />
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-4 relative z-20 bg-gradient-to-b from-transparent to-[#150508]">
                  <h4 className="text-xl font-bold font-serif">{project.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <Button variant="outline" size="sm" className="rounded-full border-primary/30 hover:bg-primary hover:text-white transition-all flex-1">
                      GitHub
                    </Button>
                    <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-white flex-1">
                      Live Demo
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl font-serif font-bold text-primary mb-6 text-glow uppercase tracking-wider">OUR Features & Services</h3>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 rounded-[2rem] flex flex-col items-center text-center group hover:bg-primary/5 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-serif font-bold mb-4">{service.title}</h4>
                <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-auto space-y-2 w-full">
                  {service.tags.map(tag => (
                    <div key={tag} className="text-xs px-4 py-2 rounded-full border border-white/5 bg-white/5 text-foreground/70 w-full text-center">
                      {tag}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-4xl font-serif font-bold text-foreground mb-4">Get In Touch</h3>
                <p className="text-muted-foreground text-lg">
                  Let's collaborate! I am always open to discussing exciting projects and new opportunities.
                </p>
              </div>

              <div className="space-y-6">
                <a href="mailto:bhumikashaklan@gmail.com" className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Mail className="w-5 h-5 text-primary group-hover:text-white" />
                  </div>
                  <span className="text-foreground/80 group-hover:text-primary transition-colors font-mono">bhumikashaklan@gmail.com</span>
                </a>
                
                <a href="tel:+919773830765" className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white" />
                  </div>
                  <span className="text-foreground/80 group-hover:text-primary transition-colors font-mono">+91 9773830765</span>
                </a>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground/80 font-mono">Gurugram, Haryana</span>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                {['Github', 'LinkedIn', 'WhatsApp'].map((platform, i) => (
                  <button key={platform} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all hover:-translate-y-1">
                    {i === 0 ? <Github className="w-4 h-4" /> : i === 1 ? <Linkedin className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] pointer-events-none rounded-full" />
              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full bg-[#080103] border border-primary/20 rounded-xl px-6 py-4 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full bg-[#080103] border border-primary/20 rounded-xl px-6 py-4 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message" 
                    rows={4}
                    className="w-full bg-[#080103] border border-primary/20 rounded-xl px-6 py-4 text-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  ></textarea>
                </div>
                <Button className="rounded-full bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-white px-8 transition-all duration-300">
                  Send Message
                </Button>
              </form>
            </div>
          </motion.div>
        </section>
        
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-muted-foreground text-sm font-mono">
        <p>© 2026 Bhumika. All rights reserved.</p>
      </footer>
    </div>
  );
}
