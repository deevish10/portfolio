import React from 'react';
import { education, industrialVisit, interests, languages, profile } from '../data/content';
import './About.css';

const About: React.FC = () => {
    return (
        <section id="about" className="section about-section">
            <h2 className="section-title">About <span className="text-gradient">Me</span></h2>

            <div className="about-content glass">
                <div className="about-text">
                    <p>
                        I am a <span className="highlight">goal-oriented MCA student &amp; Computer Science graduate</span>{' '}
                        based in {profile.location}, looking to work in an esteemed organization that provides challenging
                        opportunities for growth and development. I am passionate and willing to learn new technologies
                        and skills required for the field of work.
                    </p>

                    <div className="education-timeline">
                        <h3>Education</h3>
                        {education.map((item) => (
                            <div key={`${item.year}-${item.degree}`} className="edu-item">
                                <span className="year">{item.year}</span>
                                <div className="edu-details">
                                    <h4>{item.degree}</h4>
                                    <p>{item.institution}</p>
                                    <span className="grade">{item.grade}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="about-extras">
                        <div className="extra-block">
                            <h3>Industrial Visit</h3>
                            <h4>{industrialVisit.company}</h4>
                            <p>{industrialVisit.details}</p>
                        </div>

                        <div className="extra-meta">
                            <div className="extra-block">
                                <h3>Languages</h3>
                                <div className="chip-list">
                                    {languages.map((lang) => (
                                        <span key={lang} className="info-chip">{lang}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="extra-block">
                                <h3>Interests</h3>
                                <div className="chip-list">
                                    {interests.map((interest) => (
                                        <span key={interest} className="info-chip">{interest}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
