import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, title }) => {
    if (!products || products.length === 0) {
        return (
            <div style={styles.emptyState}>
                <p>No products found.</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {title && <h2 style={styles.title}>{title}</h2>}
            <div style={styles.grid}>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
    },
    title: {
        fontSize: '2rem',
        marginBottom: '20px',
        color: '#2c3e50',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
    },
    emptyState: {
        textAlign: 'center',
        padding: '50px',
        fontSize: '1.2rem',
        color: '#7f8c8d',
    },
};

export default ProductList;