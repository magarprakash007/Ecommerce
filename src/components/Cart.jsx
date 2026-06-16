import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { 
        cartItems, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        getTotalPrice 
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <div style={styles.emptyCart}>
                <h2>Your cart is empty</h2>
                <Link to="/products" style={styles.shopButton}>
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h2>Shopping Cart</h2>
            <div style={styles.cartContent}>
                <div style={styles.itemsList}>
                    {cartItems.map(item => (
                        <div key={item.id} style={styles.cartItem}>
                            <img 
                                src={item.images?.[0] || 'https://via.placeholder.com/100'} 
                                alt={item.title}
                                style={styles.itemImage}
                            />
                            <div style={styles.itemDetails}>
                                <h3>{item.title}</h3>
                                <p style={styles.itemPrice}>${item.price}</p>
                                <div style={styles.quantityControls}>
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        style={styles.quantityButton}
                                    >
                                        -
                                    </button>
                                    <span style={styles.quantity}>{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        style={styles.quantityButton}
                                    >
                                        +
                                    </button>
                                    <button 
                                        onClick={() => removeFromCart(item.id)}
                                        style={styles.removeButton}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                            <div style={styles.itemTotal}>
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
                <div style={styles.summary}>
                    <h3>Order Summary</h3>
                    <div style={styles.summaryRow}>
                        <span>Total Items:</span>
                        <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                    </div>
                    <div style={styles.summaryRow}>
                        <span>Total Price:</span>
                        <span style={styles.totalPrice}>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <button onClick={clearCart} style={styles.clearButton}>
                        Clear Cart
                    </button>
                    <button style={styles.checkoutButton}>
                        Proceed to Checkout
                    </button>
                </div>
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
    emptyCart: {
        textAlign: 'center',
        padding: '50px',
    },
    shopButton: {
        display: 'inline-block',
        padding: '10px 20px',
        backgroundColor: '#3498db',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px',
        marginTop: '20px',
    },
    cartContent: {
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '30px',
        marginTop: '20px',
    },
    itemsList: {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
    },
    cartItem: {
        display: 'flex',
        gap: '20px',
        padding: '15px',
        borderBottom: '1px solid #eee',
        alignItems: 'center',
    },
    itemImage: {
        width: '100px',
        height: '100px',
        objectFit: 'cover',
        borderRadius: '5px',
    },
    itemDetails: {
        flex: 1,
    },
    itemPrice: {
        color: '#2c3e50',
        fontWeight: 'bold',
    },
    quantityControls: {
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
        marginTop: '10px',
    },
    quantityButton: {
        width: '30px',
        height: '30px',
        backgroundColor: '#f0f0f0',
        border: '1px solid #ddd',
        borderRadius: '5px',
        cursor: 'pointer',
    },
    quantity: {
        fontSize: '1rem',
        minWidth: '30px',
        textAlign: 'center',
    },
    removeButton: {
        padding: '5px 10px',
        backgroundColor: '#e74c3c',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginLeft: '10px',
    },
    itemTotal: {
        fontSize: '1.1rem',
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    summary: {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        height: 'fit-content',
        position: 'sticky',
        top: '80px',
    },
    summaryRow: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '15px',
        fontSize: '1rem',
    },
    totalPrice: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    clearButton: {
        width: '100%',
        padding: '10px',
        backgroundColor: '#95a5a6',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginBottom: '10px',
    },
    checkoutButton: {
        width: '100%',
        padding: '10px',
        backgroundColor: '#27ae60',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },
};

export default Cart;