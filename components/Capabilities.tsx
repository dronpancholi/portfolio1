
import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const capabilities = [
    {
        title: "AI & ML",
        description: "Prompt engineering, fine-tuning, dataset design, model orchestration, deployment pipelines.",
        icon: "🧠"
    },
    {
        title: "Product & Web",
        description: "AI-powered prototypes, frontend generation, API orchestration, and no-code integrations.",
        icon: "🚀"
    },
    {
        title: "Tools & Platforms",
        description: "Hugging Face, OpenAI APIs, Colab, GitHub, low-code tools, and automation systems.",
        icon: "🛠️"
    }
];

const CapabilityCard = ({ title, description, icon, index }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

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
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative interactive-glass-card bg-bg-secondary/40 backdrop-blur-[32px] border border-bg-tertiary/40 shadow-glass-inner p-8 rounded-4xl shadow-md hover:shadow-accent-glow-lg transition-shadow duration-300"
        >
            <div style={{ transform: "translateZ(50px)" }} className="relative">
                <div className="text-4xl mb-4 p-3 inline-block bg-bg-tertiary/50 rounded-2xl">{icon}</div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
                <p className="text-text-secondary">{description}</p>
            </div>
        </motion.div>
    );
};

const Capabilities = () => {
    return (
        <section id="capabilities" className="py-24">
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight">Core Capabilities</h2>
                <p className="text-lg text-text-secondary mt-4 max-w-2xl mx-auto">My expertise in applying AI practically.</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8" style={{ perspective: "1000px" }}>
                {capabilities.map((cap, index) => (
                    <CapabilityCard key={cap.title} {...cap} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Capabilities;
