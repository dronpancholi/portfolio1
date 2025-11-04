import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const projects = [
    {
        title: "LifePlus Healthcare",
        description: "An AI product concept for emergency routing and health triage. Designed to optimize ambulance dispatch and provide preliminary patient assessment.",
        status: "In Development",
        tags: ["AI", "Product Design", "Healthcare"]
    },
    {
        title: "AI-Powered Code Reviewer",
        description: "A tool that integrates with Git to automatically review pull requests using fine-tuned language models, identifying potential bugs and style issues.",
        status: "Coming Soon",
        tags: ["AI", "Developer Tools", "Git"]
    },
    {
        title: "Personalized Learning Path Generator",
        description: "An application that creates custom learning paths for students based on their goals and existing knowledge, powered by a knowledge graph and generative AI.",
        status: "Coming Soon",
        tags: ["AI", "EdTech", "Generative AI"]
    }
];

const ProjectCard = ({ title, description, status, index, tags }: { title: string, description: string, status: string, index: number, tags: string[] }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
    
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        
        // For 3D tilt
        const xPct = (e.clientX - rect.left) / rect.width - 0.5;
        const yPct = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(xPct);
        y.set(yPct);
        
        // For glare effect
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
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative interactive-glass-card bg-bg-secondary/50 backdrop-blur-[20px] border border-bg-tertiary/50 shadow-glass-inner p-8 rounded-2xl shadow-md flex flex-col justify-between h-full hover:shadow-accent-glow transition-shadow duration-300"
        >
            <div style={{ transform: "translateZ(30px)" }} className="flex flex-col justify-between h-full">
                <div>
                    <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
                    <p className="text-text-secondary mb-4">{description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {tags.map((tag) => (
                            <span key={tag} className="text-xs font-medium text-brand-accent bg-brand-accent/10 px-2.5 py-1 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <span className="self-start mt-4 bg-bg-tertiary text-text-primary text-xs font-semibold px-3 py-1 rounded-full">{status}</span>
            </div>
        </motion.div>
    );
};


const Projects = () => {
    return (
        <section id="projects" className="py-24">
            <div className="bg-bg-secondary/30 backdrop-blur-[32px] border border-bg-tertiary/30 shadow-glass-inner rounded-4xl p-8 md:p-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight">Projects</h2>
                    <p className="text-lg text-text-secondary mt-4 max-w-2xl mx-auto">Showcasing my work in applied AI.</p>
                </motion.div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1000px" }}>
                    {projects.map((project, index) => (
                        <ProjectCard key={project.title} {...project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;