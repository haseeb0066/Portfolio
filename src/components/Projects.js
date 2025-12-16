import React from 'react';

const Projects = () => {
    const projects = [
        {
            name: 'Dukan',
            link: 'https://play.google.com/store/apps/details?id=pk',
            description: 'Digital wallet and business online solution. You can access many features Like product List , Khata management , Inventory management , Order management, Delivery options, Bill payments , Topup options etc.'
        },
        {
            name: 'Gigmi',
            link: 'https://play.google.com/store/apps/details?id=com.gigmi',
            description: 'Gigmi is a service-based application designed to improve labor productivity. It features a video/image-based listing system to showcase workers’ performance for transparency. Users can create private or public contracts, engage in live chat, and make secure payments through the integrated payment gateway.'
        },
        {
            name: 'EAT Smash Pakistan',
            link: 'https://play.google.com/store/apps/details?id=com.smash.pakistan',
            description: 'EAT Smash Pakistan is a food delivery app that allows users to order food from restaurants and delivery services. It provides a user-friendly interface for ordering food, tracking orders, and managing payment options.'
        },
        {
            name: 'Kunji',
            link: 'https://play.google.com/store/apps/details?id=com.kunji',
            description: "Kunji — Smart property, tenant & delivery management for seamless living!\n\nKunji – Smart Community & Property Management 🏡✨\n\nKunji is your ultimate property and community management solution, designed to streamline daily tasks for residents, property owners, and managers. Whether you need to manage tenants, deliveries, visitors, complaints, or bookings, Kunji makes everything effortless with an intuitive dashboard."
        },
    ];

    return (
        <section>
            <h2 style={{ color: 'black' }}>Projects</h2>
            <div className="projects-container">
                {projects.map(project => (
                    <div style={{ background: '#ca936d' }} key={project.name} className="project-card">
                        <h3 style={{ color: 'black' }}>{project.name}</h3>
                        <p style={{ color: 'black' }}>{project.description}</p>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-link"
                        >
                            View on Play Store
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
