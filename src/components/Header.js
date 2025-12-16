import React from 'react';

const Header = () => {
    return (
        <header style={{ background: 'black', color: ' #d9b398', padding: '30px', textAlign: 'center' }}>
            <h1>Muhammad Haseeb Sheikh</h1>
            <p style={{ fontWeight: 700, fontSize: '20px' }}>
                <span style={{ color: '#d9b398' }}>React Native Developer</span>
                <span style={{ color: 'black', margin: '0 10px' }}>----</span>
                <span style={{ color: '#d9b398' }}>5 Years Experience</span>
                <span style={{ color: 'black', margin: '0 10px' }}>----</span>
                <span style={{ color: '#d9b398' }}>Pixel-Perfect Mobile Apps</span>
            </p>
        </header>
    );
};

export default Header;