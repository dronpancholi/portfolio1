import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="min-h-[85vh] flex items-center justify-center text-center py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-4xl"
            >
                <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-4 tracking-[-0.02em] leading-tight">
                    I build ideas with <span className="text-brand-accent">artificial intelligence</span>.
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl mx-auto"
                >
                    Specializing in the application of AI systems, deep learning, and product integration.
                </motion.p>
                 <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="text-md text-text-secondary mb-8"
                >
                    Currently studying Computer Engineering and pursuing AI–ML in graduation.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                  className="flex justify-center gap-4 flex-wrap"
                >
                    <motion.a 
                        href="#projects" 
                        onClick={(e) => handleScrollClick(e, 'projects')} 
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 10 }}
                        className="bg-brand-accent text-bg-secondary font-semibold px-8 py-3 rounded-xl shadow-lg shadow-brand-accent/20 hover:shadow-accent-glow-lg transition-shadow duration-300">
                        View Projects
                    </motion.a>
                    <motion.a 
                        href="mailto:dronpancholi@gmail.com" 
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 10 }}
                        className="bg-bg-secondary/50 backdrop-blur-md border border-text-primary/5 text-text-primary font-semibold px-8 py-3 rounded-xl shadow-md hover:bg-bg-secondary/70 hover:shadow-lg transition-shadow duration-300">
                        Email Me
                    </motion.a>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="mt-16 text-sm text-text-secondary/80"
                >
                    Based in Surendranagar, Gujarat. Open to collaborations and product roles.
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Hero;