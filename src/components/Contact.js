import React from 'react';

const Contact = () => {
    return (
        <section>
            <h2 style={{ color: 'black' }}>Contact</h2>
            <p style={{ color: 'black' }}>Phone Number:
                <a
                    href="tel:+923130441113"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginLeft: '12px' }}
                    className="contact-link">
                    +923130441113
                </a>
            </p>
            <p style={{ color: 'black' }}>Email Address:
                <a href="mailto:haseebsheikh0066@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginLeft: '17px' }}
                    className="contact-link">
                    haseebsheikh0066@gmail.com
                </a>
            </p>
            <p style={{ color: 'black' }}>LinkedIn Profile:
                <a href="https://www.linkedin.com/in/muhammad-haseeb-sheikh-4aaa891a5/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginLeft: '10px' }}
                    className="contact-link">
                    LinkedIn Profile
                </a>
            </p>
        </section>
    );
};

export default Contact;
