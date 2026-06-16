import React, { useState, useEffect } from 'react';
import ProductList from '../components/ProductList';
import LoadingSpinner from '../components/LoadingSpinner';
import { getAllProducts } from '../services/api';


const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadFeaturedProducts();
    }, []);

    const loadFeaturedProducts = async () => {
        const products = await getAllProducts();
        // Get first 8 products as featured
        setFeaturedProducts(products.slice(0, 8));
        setLoading(false);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div>
            <div style={styles.hero}>
                <h1>Welcome to Fake Store</h1>
                <p>Discover amazing products at great prices!</p>
            </div>
            <ProductList products={featuredProducts} title="Featured Products" />
        </div>
    );
};

const styles = {
    hero: {
        backgroundColor: '#34495e',
        color: 'white',
        textAlign: 'center',
        padding: '60px 20px',
        marginBottom: '30px',
    },
};

export default Home;