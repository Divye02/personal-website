import React from 'react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Project One",
            description: "A cutting-edge web application built with React and Node.js.",
            tags: ["React", "Node.js", "MongoDB"]
        },
        {
            title: "Project Two",
            description: "Mobile-first e-commerce platform with seamless checkout.",
            tags: ["Next.js", "Stripe", "Tailwind"]
        },
        {
            title: "Project Three",
            description: "Real-time data visualization dashboard for analytics.",
            tags: ["D3.js", "Firebase", "TypeScript"]
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">Featured Work</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
