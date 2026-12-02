import React from 'react';
import { profile } from '../data/content';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background">
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </div>

            <div className="hero-content">
                <h2 className="greeting">Hello, I'm</h2>
                <h1 className="name">{profile.name}</h1>
                <p className="tagline" style={{ maxWidth: '800px', fontSize: '1.1rem', lineHeight: '1.6', margin: '0 auto 2.5rem' }}>
                    {profile.objective}
                </p>


            </div>
        </section>
    );
};

export default Hero;
