import React, { useState, useEffect } from 'react';
import ProductList from '../components/ProductList';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import { getAllProducts, getProductsByCategory } from '../services/api';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadProducts();
    }, [selectedCategory]);

    const loadProducts = async () => {
        setLoading(true);
        let data;
        if (selectedCategory) {
            data = await getProductsByCategory(selectedCategory);
        } else {
            data = await getAllProducts();
        }
        setProducts(data);
        setLoading(false);
    };

    const handleCategorySelect = (categoryId) => {
        setSelectedCategory(categoryId);
    };

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div style={styles.container}>
            <h1>Our Products</h1>
            <div style={styles.searchBar}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={styles.searchInput}
                />
            </div>
            <CategoryFilter 
                onCategorySelect={handleCategorySelect}
                selectedCategory={selectedCategory}
            />
            <ProductList products={filteredProducts} />
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
    },
    searchBar: {
        marginBottom: '20px',
    },
    searchInput: {
        width: '100%',
        padding: '12px',
        fontSize: '1rem',
        border: '1px solid #ddd',
        borderRadius: '5px',
    },
};

export default Products;