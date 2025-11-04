import React, { useState, useRef, useMemo } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Plane } from '@react-three/drei';
import * as THREE from 'three';

// Icons
const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

// WebGL Liquid Glass Effect Component
const LiquidGlass = () => {    
    // FIX: The `Shader` type is not an exported member of the 'three' namespace. Use `THREE.WebGLProgramParameters` for the shader object from `onBeforeCompile`.
    const materialRef = useRef<THREE.WebGLProgramParameters | null>(null);

    useFrame((state, delta) => {
        // FIX: Replaced manual event listener with idiomatic r3f `useFrame` state for better performance.
        if (materialRef.current) {
            // Animate for a fluid feel
            materialRef.current.uniforms.u_time.value += delta * 0.1;
            
            // The shader logic expects mouse coords in [-0.5, 0.5] range.
            // state.pointer from R3F is in [-1, 1], so we scale it.
            const target = state.pointer.clone().multiplyScalar(0.5);
            
            // Move light glare towards mouse
            materialRef.current.uniforms.u_mouse.value.lerp(target, 0.05);
        }
    });

    // FIX: Use the `THREE.WebGLProgramParameters` type for the shader parameter, as `THREE.Shader` is not an exported member.
    const onBeforeCompile = (shader: THREE.WebGLProgramParameters) => {
        shader.uniforms.u_time = { value: 0 };
        shader.uniforms.u_mouse = { value: new THREE.Vector2(0, 0) };

        shader.fragmentShader = `
            uniform float u_time;
            uniform vec2 u_mouse;
        ` + shader.fragmentShader;
        
        // Add a soft, moving light glare
        shader.fragmentShader = shader.fragmentShader.replace(
            `#include <dithering_fragment>`,
            `#include <dithering_fragment>
            
            float glare = smoothstep(0.4, 0.0, length(vUv - 0.5 - u_mouse));
            vec3 glareColor = vec3(1.0, 1.0, 1.0) * pow(glare, 6.0) * 0.4;
            gl_FragColor.rgb += glareColor;
            `
        );
        materialRef.current = shader;
    };
    
    return (
        <Plane args={[1, 1]} scale={[30, 2, 1]}>
             <MeshTransmissionMaterial
                background={new THREE.Color('#f9fafb')}
                transmission={1}
                thickness={0.2}
                roughness={0.15}
                chromaticAberration={0.06}
                anisotropy={0.3}
                distortion={0.1}
                distortionScale={0.2}
                temporalDistortion={0.2}
                iridescence={0.2}
                iridescenceIOR={1.2}
                iridescenceThicknessRange={[100, 1000]}
                onBeforeCompile={onBeforeCompile}
            />
        </Plane>
    );
};


// Main Header Component
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const headerRef = useRef<HTMLDivElement>(null);
    
    const { scrollY } = useScroll();

    // Elastic scroll effect
    const scaleY = useSpring(useTransform(scrollY, [0, 150], [1, 0.9]), { stiffness: 300, damping: 30 });
    const translateY = useSpring(useTransform(scrollY, [0, 150], ['0%', '-5%']), { stiffness: 300, damping: 30 });
    
    const navLinks = useMemo(() => [
        { href: '#hero', label: 'Home' },
        { href: '#skills', label: 'Skills' },
        { href: '#projects', label: 'Projects' },
        { href: '#about', label: 'About' },
        { href: '#contact', label: 'Contact' },
    ], []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (!href) return;
        
        const targetId = href.substring(1);
        if (href === '#hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <>
            <motion.header
                ref={headerRef}
                style={{ scaleY, translateY, transformOrigin: 'top' }}
                // FIX: Used border-radius for cleaner rounded corners and removed the separate masking div.
                className="fixed top-0 left-0 w-full h-24 z-50 overflow-hidden rounded-b-4xl"
            >
                {/* Canvas for WebGL Glass Effect */}
                <div className="absolute inset-0 pointer-events-none">
                    <Canvas orthographic camera={{ zoom: 100, position: [0, 0, 100] }}>
                        <LiquidGlass />
                    </Canvas>
                </div>
                
                {/* HTML Content Layer */}
                <div className="relative z-10 container mx-auto px-6 md:px-12 h-full flex justify-between items-center">
                    <a href="#hero" onClick={handleNavClick} className="text-2xl font-bold tracking-tight text-text-primary/80">
                        <span className="metallic-text relative" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
                            Dron Pancholi
                        </span>
                    </a>
                    
                    <nav className="hidden md:flex items-center space-x-10">
                        {navLinks.map(link => (
                            <motion.a 
                                key={link.href} 
                                href={link.href} 
                                onClick={handleNavClick} 
                                whileHover={{ scale: 1.1, y: -2 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                                className="text-text-primary/70 hover:text-text-primary transition-colors font-medium"
                                style={{ textShadow: '0 1px 1px rgba(255,255,255,0.7)' }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </nav>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu" className="p-2 rounded-full text-text-primary/80 hover:bg-white/20 transition-colors">
                           {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>

            </motion.header>

            {/* Mobile Menu */}
             <motion.div
                animate={isMenuOpen ? "open" : "closed"}
                variants={{
                    open: { opacity: 1, pointerEvents: 'auto' },
                    closed: { opacity: 0, pointerEvents: 'none' },
                }}
                transition={{ duration: 0.3 }}
                className="md:hidden fixed inset-0 z-40 bg-black/10"
                onClick={() => setIsMenuOpen(false)}
            >
                <motion.div 
                    variants={{
                        open: { y: 0, opacity: 1 },
                        closed: { y: -20, opacity: 0 },
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="absolute top-28 left-4 right-4 bg-white/80 backdrop-blur-xl border border-white/40 rounded-3xl shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <nav className="flex flex-col items-center space-y-1 p-2">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} onClick={handleNavClick} className="text-text-primary font-semibold hover:bg-black/5 transition-colors py-3 text-lg w-full text-center rounded-2xl">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </motion.div>
            </motion.div>
        </>
    );
};

export default Header;