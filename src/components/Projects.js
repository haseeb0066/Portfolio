import React from 'react';

const Projects = () => {
    const projects = [
        {
            name: 'Gigmi',
            link: 'https://play.google.com/store/apps/details?id=com.gigmi',
            description: 'A marketplace app for buying and selling products online.'
        },
        {
            name: 'EAT Smash Pakistan',
            link: 'https://play.google.com/store/apps/details?id=com.smash.pakistan',
            description: 'Food delivery app with seamless order tracking.'
        },
        {
            name: 'Dukan',
            link: 'https://play.google.com/store/apps/details?id=pk',
            description: 'Digital wallet and business online solution.'
        }
    ];

    return (
        <section>
            <h2>Projects</h2>
            <div className="projects-container">
                {projects.map(project => (
                    <div key={project.name} className="project-card">
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <a href={project.link} target="_blank">View on Play Store</a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
