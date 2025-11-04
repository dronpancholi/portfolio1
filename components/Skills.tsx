import React, { useRef } from 'react';
// FIX: Import `Variants` type to explicitly type animation variants.
import { motion, useMotionValue, useTransform, useSpring, Variants } from 'framer-motion';

// SVG Icons as React Components, updated for better accuracy
const PythonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" viewBox="0 0 256 256">
        <g fill="currentColor">
            <path d="M128 26.3c-27.5 0-48.3 22.2-48.3 49.3v26.3h96.7v-26c0-27.1-21.4-49.6-48.4-49.6zm-24.2 49.3c0-13.4 10.9-24.6 24.3-24.6s24.3 11.2 24.3 24.6H103.8z" opacity=".4"/>
            <path d="M128 229.7c27.5 0 48.3-22.2 48.3-49.3v-26.3H79.3v26c.1 27.1 21.4 49.6 48.7 49.6zm24.2-49.3c0 13.4-10.9 24.6-24.3 24.6s-24.3-11.2-24.3-24.6h48.6z"/>
            <path d="M101.7 128.3a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0z" opacity=".4"/>
            <path d="M167.3 128.3a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0z"/>
        </g>
    </svg>
);
const TensorFlowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" viewBox="0 0 24 24">
      <path fill="currentColor" d="M3.375 6.25l7.031 4.047v8.531l-7.031-4.047zm17.25 0l-7.031 4.047v8.531l7.031-4.047zM4.906 4.313L12 0l7.094 4.313l-7.094 4.078zm1.532 9.718l4.437 2.563v-5.157l-4.437-2.546z"/>
    </svg>
);
const PyTorchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" viewBox="0 0 24 24">
       <path fill="currentColor" d="M14.74 3.42c-1.2-1.34-3.21-1.56-4.66-.54l-.45.32c-1.45 1.01-1.66 3.02-.54 4.66l.32.45c.42.59 1.05.99 1.74 1.15l4.31.97c-.24.57-.61 1.07-1.07 1.48l-1.9 1.66a3.83 3.83 0 0 0-1.15 2.79v.33c0 .59.48 1.07 1.07 1.07h.1c.59 0 1.07-.48 1.07-1.07v-.33c0-.36.1-.7.29-1l1.9-1.66a3.83 3.83 0 0 0 1.15-2.79c0-.6-.16-1.18-.45-1.7l-4.3-.97c.24-.57.61-1.07 1.07-1.48l1.9-1.66c1.12-1.64.9-3.65-.54-4.66l-.32-.45Z"/>
       <path fill="currentColor" className="opacity-60" d="M9.18 19.31c-1.34 1.2-1.56 3.21-.54 4.66l.32.45c1.01 1.45 3.02 1.66 4.66.54l.45-.32c-1.45-1.01-1.66-3.02-.54-4.66l.32-.45a3.83 3.83 0 0 0-1.74-1.15l-4.31-.97c.24-.57.61-1.07 1.07-1.48l1.9-1.66c1.64-1.12 1.85-3.13.84-4.66l-.32-.45c-1.01-1.45-3.02-1.66-4.66-.54l-.45.32c-1.45 1.01-1.66 3.02-.54 4.66l.32.45c.42.59 1.05.99 1.74 1.15l4.31.97c-.24.57-.61 1.07-1.07 1.48l-1.9 1.66a3.83 3.83 0 0 0-1.15 2.79Z"/>
    </svg>
);
const ScikitLearnIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" viewBox="0 0 24 24">
        <path fill="currentColor" className="opacity-60" d="M12.003 16.035l-5.518-3.186l-.001 3.535l5.519 3.186z"/>
        <path fill="currentColor" d="M6.484 9.663l5.519-3.185l5.516 3.185l-5.516 3.186zM17.519 12.849l-5.516-3.186v6.37l5.516-3.184z"/>
    </svg>
);
const LangChainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
);
const JsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" viewBox="0 0 24 24">
        <path fill="currentColor" d="M17.5 18H15c-.41 0-.75-.34-.75-.75V6.81c0-.41.34-.75.75-.75s.75.34.75.75v9.69h1.75c.41 0 .75.34.75.75s-.34.75-.75.75zm-6.25-1.8c-.45 0-.84-.15-1.12-.42c-.28-.27-.44-.65-.44-1.13c0-.41.13-.76.38-.97c.25-.21.6-.38 1.06-.51l1.1-.3c.22-.06.4-.15.54-.27s.21-.27.21-.45c0-.28-.1-.48-.32-.63s-.5-.22-.85-.22c-.63 0-1.1.25-1.38.72c-.17.3-.48.48-.81.48c-.5 0-.88-.34-.91-.82c-.03-.5.33-.94.84-1c.45-.06.98-.09 1.58-.09c1.46 0 2.5.38 3.12 1.12c.62.75.94 1.75.94 3c0 .8-.22 1.47-.66 2.01c-.44.54-1.04.94-1.8 1.2c-.39.14-.82.26-1.28.36c-.5.11-.88.29-1.12.52c-.25.23-.38.54-.38.9v.06c0 .48.2.87.59 1.12c.39.25.9.38 1.5.38c.75 0 1.35-.25 1.75-.72c.18-.21.45-.33.74-.33c.48 0 .88.35.91.82c.04.5-.33.95-.84 1.03c-.61.1-1.3.15-2.06.15z"/>
    </svg>
);
const ReactIcon = () => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-12 h-12 mx-auto"><title>React Logo</title><circle cx="0" cy="0" r="2.05" fill="currentColor"></circle><g stroke="currentColor" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2"></ellipse><ellipse rx="11" ry="4.2" transform="rotate(60)"></ellipse><ellipse rx="11" ry="4.2" transform="rotate(120)"></ellipse></g></svg>
);
const NodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" viewBox="0 0 24 24">
    <path fill="currentColor" d="M20.85 7.37L12.82 2.63a1.64 1.64 0 0 0-1.64 0L3.15 7.37a1.64 1.64 0 0 0-.82 1.42v9.42c0 .66.39 1.26.98 1.52L6 21.61c.42.18.9.18 1.32 0l4.67-2.34a1.67 1.67 0 0 0 .83-1.43v-4.1l-3.35-1.92v2.24L7 17.2v-7.5l5-2.87l5 2.87v7.5l-2.67 1.33v-2.24l-3.33 1.92v4.1c0 .67.31 1.28.83 1.43l4.67 2.34c.42.18.9.18 1.32 0l1.87-.94c.6-.26.98-.86.98-1.52V8.79c0-.56-.31-1.08-.82-1.42zM12 3.8l6.37 3.68L12 11.16L5.63 7.48z"/>
  </svg>
);
const LLMIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M15.75 3v1.5M3 8.25h1.5M19.5 8.25h1.5M8.25 21v-1.5M15.75 21v-1.5M3 15.75h1.5M19.5 15.75h1.5M12 6.75a5.25 5.25 0 11-5.25 5.25A5.25 5.25 0 0112 6.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" />
    </svg>
);


const skills = [
    { name: 'Python', icon: <PythonIcon /> },
    { name: 'TensorFlow', icon: <TensorFlowIcon /> },
    { name: 'PyTorch', icon: <PyTorchIcon /> },
    { name: 'Scikit-learn', icon: <ScikitLearnIcon /> },
    { name: 'LangChain', icon: <LangChainIcon /> },
    { name: 'JavaScript', icon: <JsIcon /> },
    { name: 'React', icon: <ReactIcon /> },
    { name: 'Node.js', icon: <NodeIcon /> },
    { name: 'LLMs', icon: <LLMIcon /> },
];

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
        duration: 0.5, 
        ease: "easeOut" 
    }
  },
};

const iconVariants: Variants = {
    hover: {
        y: -6,
        scale: 1.1,
        transition: { type: "spring", stiffness: 300, damping: 10 }
    }
};


const SkillCard = ({ name, icon }: { name: string; icon: React.ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        
        const xPct = (e.clientX - rect.left) / rect.width - 0.5;
        const yPct = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(xPct);
        y.set(yPct);
        
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        ref.current.style.setProperty("--mouse-x", `${mouseX}px`);
        ref.current.style.setProperty("--mouse-y", `${mouseY}px`);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            variants={itemVariants}
            whileHover="hover"
            className="relative group text-center p-4 bg-bg-secondary/35 backdrop-blur-[32px] border border-bg-tertiary/40 rounded-2xl shadow-md hover:shadow-accent-glow hover:border-bg-tertiary/60 transition-all duration-300 cursor-pointer interactive-glass-card"
        >
            <div className="absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-bg-primary/80 backdrop-blur-sm rounded-md text-text-primary text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                {name}
            </div>
            <div style={{ transform: "translateZ(25px)" }}>
                <motion.div 
                    variants={iconVariants}
                    className="mb-3 flex justify-center items-center h-16 text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                    {icon}
                </motion.div>
                <h3 className="font-medium text-text-secondary text-sm">{name}</h3>
            </div>
        </motion.div>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="py-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight">Technologies & Tools</h2>
                <p className="text-lg text-text-secondary mt-4 max-w-2xl mx-auto">The tech stack I use to build intelligent applications.</p>
            </motion.div>
            <motion.div 
                className="max-w-4xl mx-auto grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-6" 
                style={{ perspective: "800px" }}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {skills.map((skill) => (
                    <SkillCard key={skill.name} {...skill} />
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;