import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { getTotalItems } = useCart();
    const cartItemCount = getTotalItems();

    return (
        <nav style={styles.navbar}>
            <div style={styles.container}>
                <Link to="/" style={styles.logo}>
                    🛍️ Fake Store
                </Link>
                <div style={styles.navLinks}>
                    <Link to="/" style={styles.navLink}>Home</Link>
                    <Link to="/products" style={styles.navLink}>Products</Link>
                    <Link to="/about" style={styles.navLink}>About</Link>
                    <Link to="/cart" style={styles.cartLink}>
                        🛒 Cart
                        {cartItemCount > 0 && (
                            <span style={styles.cartBadge}>{cartItemCount}</span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

const styles = {
    navbar: {
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        color: 'white',
        fontSize: '1.5rem',
        fontWeight: 'bold',
        textDecoration: 'none',
    },
    navLinks: {
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
    },
    navLink: {
        color: 'white',
        textDecoration: 'none',
        fontSize: '1rem',
        transition: 'color 0.3s',
    },
    cartLink: {
        color: 'white',
        textDecoration: 'none',
        fontSize: '1.2rem',
        position: 'relative',
    },
    cartBadge: {
        position: 'absolute',
        top: '-10px',
        right: '-15px',
        backgroundColor: '#e74c3c',
        color: 'white',
        borderRadius: '50%',
        padding: '2px 6px',
        fontSize: '0.8rem',
    },
};

export default Navbar;