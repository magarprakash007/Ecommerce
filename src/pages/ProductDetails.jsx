import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentImage, setCurrentImage] = useState(0);
    const { addToCart } = useCart();

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        const data = await getProductById(id);
        if (data) {
            setProduct(data);
        }
        setLoading(false);
    };

    const handleAddToCart = () => {
        addToCart(product);
        toast.success(`${product.title} added to cart!`);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!product) {
        return (
            <div style={styles.error}>
                <h2>Product not found</h2>
                <button onClick={() => navigate('/products')} style={styles.button}>
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <button onClick={() => navigate(-1)} style={styles.backButton}>
                ← Back
            </button>
            <div style={styles.productContainer}>
                <div style={styles.imageGallery}>
                    <img 
                        src={product.images?.[currentImage] || 'https://via.placeholder.com/400'} 
                        alt={product.title}
                        style={styles.mainImage}
                    />
                    {product.images && product.images.length > 1 && (
                        <div style={styles.thumbnailContainer}>
                            {product.images.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`Thumbnail ${index + 1}`}
                                    style={{
                                        ...styles.thumbnail,
                                        ...(currentImage === index ? styles.activeThumbnail : {})
                                    }}
                                    onClick={() => setCurrentImage(index)}
                                />
                            ))}
                        </div>
                    )}
                </div>
                <div style={styles.productInfo}>
                    <h1>{product.title}</h1>
                    <p style={styles.category}>Category: {product.category?.name || 'Uncategorized'}</p>
                    <p style={styles.price}>${product.price}</p>
                    <p style={styles.description}>{product.description}</p>
                    <button onClick={handleAddToCart} style={styles.addToCartButton}>
                        Add to Cart 🛒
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
    backButton: {
        padding: '10px 20px',
        backgroundColor: '#95a5a6',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginBottom: '20px',
    },
    productContainer: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
    },
    imageGallery: {
        position: 'sticky',
        top: '100px',
    },
    mainImage: {
        width: '100%',
        height: 'auto',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    thumbnailContainer: {
        display: 'flex',
        gap: '10px',
    },
    thumbnail: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '5px',
        cursor: 'pointer',
        border: '2px solid transparent',
    },
    activeThumbnail: {
        borderColor: '#3498db',
    },
    productInfo: {
        padding: '20px',
    },
    category: {
        color: '#7f8c8d',
        marginBottom: '10px',
    },
    price: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#2c3e50',
        margin: '20px 0',
    },
    description: {
        lineHeight: '1.6',
        color: '#555',
        marginBottom: '30px',
    },
    addToCartButton: {
        padding: '15px 30px',
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        fontSize: '1.1rem',
        cursor: 'pointer',
        width: '100%',
    },
    error: {
        textAlign: 'center',
        padding: '50px',
    },
    button: {
        padding: '10px 20px',
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },
};

export default ProductDetails;