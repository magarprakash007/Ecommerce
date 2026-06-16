import React from 'react';

const About = () => {
    return (
        <div style={styles.container}>
            <h1>About Fake Store</h1>
            <div style={styles.content}>
                <p>
                    This is a demo e-commerce application built with React. 
                    It uses the Fake Store API (Platzi Fake Store API) to fetch product data.
                </p>
                <h2>Features:</h2>
                <ul>
                    <li>View all products</li>
                    <li>Search products by name</li>
                    <li>Filter products by category</li>
                    <li>View product details</li>
                    <li>Add/remove products from cart</li>
                    <li>Update product quantities</li>
                    <li>Responsive design</li>
                </ul>
                <h2>Technologies Used:</h2>
                <ul>
                    <li>React.js</li>
                    <li>React Router DOM</li>
                    <li>Context API for state management</li>
                    <li>Fetch API for HTTP requests</li>
                </ul>
                <h2>API Used:</h2>
                <p>
                    This project uses the <a href="https://api.escuelajs.co/docs" target="_blank" rel="noopener noreferrer">
                    Platzi Fake Store API</a> - A free fake API for e-commerce applications.
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '40px 20px',
    },
    content: {
        lineHeight: '1.6',
    },
};

export default About;