import React, { useState } from 'react';
import { projects } from '../data/content';
import './Projects.css';

const Projects: React.FC = () => {
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const toggleDetails = (id: number) => {
        setExpandedId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="projects" className="section projects-section">
            <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>

            <div className="projects-grid">
                {projects.map((project) => {
                    const isExpanded = expandedId === project.id;
                    return (
                        <div key={project.id} className="project-card glass">
                            <div className="card-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                                {isExpanded && (
                                    <ul className="project-highlights">
                                        {project.highlights.map((point, idx) => (
                                            <li key={idx}>{point}</li>
                                        ))}
                                    </ul>
                                )}
                                <div className="tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="card-actions">
                                <button
                                    type="button"
                                    className="btn-small"
                                    onClick={() => toggleDetails(project.id)}
                                >
                                    {isExpanded ? 'Hide Details' : 'View Details'}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Projects;
