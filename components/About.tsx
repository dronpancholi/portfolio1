import React from 'react';
import { motion } from 'framer-motion';
import { dronPancholiImage } from '../assets/dron-image';

const About = () => {
    return (
        <section id="about" className="py-24">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-6xl mx-auto bg-bg-secondary/35 backdrop-blur-[32px] border border-bg-tertiary/40 shadow-glass-inner p-8 md:p-12 rounded-4xl shadow-lg"
            >
                <div className="grid md:grid-cols-3 gap-12 items-center">
                    <motion.div 
                        className="md:col-span-1"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                         <div className="relative aspect-square w-full max-w-xs mx-auto md:max-w-none rounded-4xl shadow-accent-glow overflow-hidden transform hover:scale-105 transition-transform duration-300">
                             <img 
                                src={dronPancholiImage} 
                                alt="Dron Pancholi"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                    <div className="md:col-span-2">
                        <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-8 tracking-tight text-center md:text-left">About Me</h2>
                        <div className="space-y-6 text-lg text-text-secondary font-light leading-relaxed">
                          <p>
                              I am a Computer Engineering student with a deep passion for Artificial Intelligence, deep learning, and modern web technologies. My focus is on the practical application of AI — building tangible products and solutions that solve real-world problems.
                          </p>
                          <p>
                              I leverage cutting-edge AI tools and platforms to build things end-to-end, often without relying on extensive manual backend coding. This allows for rapid prototyping and delivering AI-powered results efficiently.
                          </p>
                          <p>
                              With a results-driven mindset, I am constantly exploring new ways to integrate, orchestrate, and deploy intelligent systems to create value.
                          </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;