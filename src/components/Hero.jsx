import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    Hi, I'm <span className="highlight">Divye</span>
                </h1>
                <p className="hero-subtitle">
                    Building digital experiences that matter.
                </p>
                <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary">View Work</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
