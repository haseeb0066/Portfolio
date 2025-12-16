import React from 'react';

const Skills = () => {
    const skills = ['React Native', 'JavaScript', 'Redux', 'Firebase', 'REST APIs', 'CI/CD Operations', 'Google Play Integrity API',
        'Third-Party Integrations', 'Offline Storage', 'Animations', 'Performance Optimsation', "ASE and SEC encryption", "NFC Card Payment", "BVS SDK integration",
        "Google APIs"
    ];

    return (
        <section>
            <h2 style={{ color: 'black' }}>Skills</h2>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', listStyle: 'none', padding: 0 }}>
                {skills.map(skill => (
                    <li key={skill} style={{ background: '#ca936d', color: 'black', padding: '5px 15px', borderRadius: '20px' }}>{skill}</li>
                ))}
            </ul>
        </section>
    );
};

export default Skills;
