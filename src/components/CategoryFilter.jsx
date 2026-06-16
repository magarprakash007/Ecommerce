import React, { useState, useEffect } from 'react';
import { getAllCategories } from '../services/api';

const CategoryFilter = ({ onCategorySelect, selectedCategory }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        const data = await getAllCategories();
        setCategories(data);
        setLoading(false);
    };

    if (loading) {
        return <div style={styles.loading}>Loading categories...</div>;
    }

    return (
        <div style={styles.container}>
            <button
                onClick={() => onCategorySelect(null)}
                style={{
                    ...styles.button,
                    ...(!selectedCategory ? styles.activeButton : {})
                }}
            >
                All Products
            </button>
            {categories.map(category => (
                <button
                    key={category.id}
                    onClick={() => onCategorySelect(category.id)}
                    style={{
                        ...styles.button,
                        ...(selectedCategory === category.id ? styles.activeButton : {})
                    }}
                >
                    {category.name}
                </button>
            ))}
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    button: {
        padding: '8px 16px',
        backgroundColor: 'white',
        border: '1px solid #ddd',
        borderRadius: '20px',
        cursor: 'pointer',
        transition: 'all 0.3s',
        fontSize: '0.9rem',
    },
    activeButton: {
        backgroundColor: '#3498db',
        color: 'white',
        borderColor: '#3498db',
    },
    loading: {
        padding: '20px',
        textAlign: 'center',
        color: '#7f8c8d',
    },
};

export default CategoryFilter;