import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
        toast.success(`${product.title} added to cart!`);
    };

    return (
        <div style={styles.card}>
            <Link to={`/product/${product.id}`} style={styles.link}>
                <div style={styles.imageContainer}>
                    <img 
                        src={product.images?.[0] || 'https://via.placeholder.com/300'} 
                        alt={product.title}
                        style={styles.image}
                    />
                </div>
                <div style={styles.content}>
                    <h3 style={styles.title}>{product.title}</h3>
                    <p style={styles.price}>${product.price}</p>
                    <p style={styles.category}>{product.category?.name || 'Uncategorized'}</p>
                </div>
            </Link>
            <button onClick={handleAddToCart} style={styles.button}>
                Add to Cart 🛒
            </button>
        </div>
    );
};

const styles = {
    card: {
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        transition: 'transform 0.3s, box-shadow 0.3s',
        backgroundColor: 'white',
        cursor: 'pointer',
    },
    link: {
        textDecoration: 'none',
        color: 'inherit',
    },
    imageContainer: {
        height: '200px',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    content: {
        padding: '15px',
    },
    title: {
        fontSize: '1rem',
        margin: '0 0 10px 0',
        color: '#333',
    },
    price: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#2c3e50',
        margin: '5px 0',
    },
    category: {
        fontSize: '0.8rem',
        color: '#7f8c8d',
        margin: '0',
    },
    button: {
        width: '100%',
        padding: '10px',
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: 'background-color 0.3s',
    },
};

export default ProductCard;