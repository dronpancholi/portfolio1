import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-transparent py-8 mt-12">
            <div className="container mx-auto px-6 md:px-12 text-center text-text-secondary/80">
                <p>&copy; {currentYear} Dron Pancholi — Built with an AI-first approach.</p>
            </div>
        </footer>
    );
};

export default Footer;