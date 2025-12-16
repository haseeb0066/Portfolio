import React from 'react';

const Skills = () => {
    const skills = ['React Native', 'JavaScript', 'TypeScript', 'Redux', 'Firebase', 'REST APIs', 'CI/CD', 'Google Play Integrity API'];

    return (
        <section>
            <h2>Skills</h2>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', listStyle: 'none', padding: 0 }}>
                {skills.map(skill => (
                    <li key={skill} style={{ background: '#007bff', color: '#fff', padding: '5px 15px', borderRadius: '20px' }}>{skill}</li>
                ))}
            </ul>
        </section>
    );
};

export default Skills;
