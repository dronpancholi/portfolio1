import React from 'react';
import { motion } from 'framer-motion';

// SVG Icons for social links
const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-brand-accent" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
);

const GitHubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-brand-accent" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-brand-accent" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/>
    </svg>
);

const DiscordIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-brand-accent" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.3698c-0.875-0.575-1.849-1.045-2.889-1.393.111.39.21.79.289 1.192-1.221-0.443-2.522-0.754-3.886-0.954-0.429-0.079-0.867-0.14-1.309-0.18-1.328-0.128-2.688 0.04-3.988 0.443-0.149.04-0.288.09-0.438.14-1.609.52-2.998 1.4-4.129 2.59-0.02.02-0.03.03-0.04.04-1.579 1.839-2.639 4.119-2.989 6.649-0.02.13-0.03.26-0.04.39-0.01.1-0.01.2-0.01.31 0 0.1 0 0.19.01 0.29s0.01.2.01.3c0.189 2.159 1.059 4.119 2.459 5.628 0.02.02.04.04.05.05 1.42 1.58 3.25 2.76 5.34 3.449 0.4.13.81.24 1.23.34l0.02.01c0.55.12 1.11.22 1.68.29 0.58.08 1.16.14 1.75.17 0.949.04 1.898-0.02 2.828-0.18.2-.04.39-.08.59-.12 1.949-0.4 3.759-1.21 5.289-2.42.02-.02.04-.03.05-.05 1.63-1.8 2.73-4.159 3.01-6.729 0.01-0.12.02-0.24.03-0.36 0-0.13.01-0.26.01-0.39 0-0.15-0.01-0.3-0.01-0.45-0.02-0.19-0.04-0.38-0.06-0.57-0.249-2.5-1.289-4.719-2.829-6.498-0.02-.02-0.03-.04-0.04-.05-0.471-0.52-0.992-0.98-1.553-1.38-0.09-.06-0.18-.12-0.27-.19-0.1-.06-0.19-.13-0.29-.19zm-5.488 12.87c-0.721 0-1.319-0.599-1.319-1.33s0.598-1.33 1.319-1.33c0.72 0 1.318 0.599 1.318 1.33s-0.598 1.33-1.318 1.33zm-4.68-0.01c-0.72 0-1.318-0.599-1.318-1.33s0.598-1.33 1.318-1.33c0.72 0 1.319 0.599 1.319 1.33.01 0.731-0.589 1.33-1.319 1.33z"/>
    </svg>
);


const socials = [
    { name: 'Email', href: 'mailto:dronpancholi@gmail.com', username: 'dronpancholi@gmail.com', icon: <EmailIcon /> },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/dronpancholi', username: '@dronpancholi', icon: <LinkedInIcon /> },
    { name: 'GitHub', href: 'https://github.com/dronpancholi', username: '@dronpancholi', icon: <GitHubIcon /> },
    { name: 'Instagram', href: 'https://instagram.com/dronpancholi', username: '@dronpancholi', icon: <InstagramIcon /> },
    { name: 'Discord', href: '#', username: 'dronpancholi', icon: <DiscordIcon /> },
];

const Contact = () => {
    return (
        <section id="contact" className="py-24">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight">Get In Touch</h2>
                    <p className="text-lg text-text-secondary mt-4 max-w-2xl mx-auto">I'm open to collaborations and new opportunities.</p>
                </div>
                
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
                    <div className="space-y-4 bg-bg-secondary/35 backdrop-blur-[32px] border border-bg-tertiary/40 shadow-glass-inner p-8 md:p-10 rounded-4xl shadow-lg">
                        <h3 className="text-2xl font-bold text-text-primary mb-2">Contact Details</h3>
                         {socials.map(social => (
                            <a 
                                key={social.name} 
                                href={social.href} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex items-center space-x-4 p-3 rounded-2xl hover:bg-black/5 transition-colors duration-300 group -m-3"
                            >
                               <div className="bg-bg-tertiary/60 p-3 rounded-xl flex-shrink-0 flex items-center justify-center transform group-hover:scale-110 group-hover:bg-bg-tertiary/90 transition-all duration-300">
                                   {social.icon}
                               </div>
                                <div>
                                    <h4 className="font-semibold text-text-primary">{social.name}</h4>
                                    <p className="text-brand-accent group-hover:underline break-all text-sm">{social.username}</p>
                                </div>
                            </a>
                        ))}
                    </div>

                    <form name="contact" method="POST" data-netlify="true" className="space-y-6 bg-bg-secondary/35 backdrop-blur-[32px] border border-bg-tertiary/40 shadow-glass-inner p-8 md:p-10 rounded-4xl shadow-lg">
                        <input type="hidden" name="form-name" value="contact" />
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Full Name</label>
                            <input type="text" name="name" id="name" required className="block w-full px-4 py-3 rounded-xl bg-white/50 border border-bg-tertiary focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 transition-all duration-300"/>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
                            <input type="email" name="email" id="email" required className="block w-full px-4 py-3 rounded-xl bg-white/50 border border-bg-tertiary focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 transition-all duration-300"/>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                            <textarea id="message" name="message" rows={4} required className="block w-full px-4 py-3 rounded-xl bg-white/50 border border-bg-tertiary focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/50 transition-all duration-300"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-brand-accent text-bg-primary font-semibold px-8 py-4 rounded-xl shadow-lg shadow-brand-accent/20 hover:shadow-accent-glow-lg transform hover:scale-105 transition-all duration-300">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;