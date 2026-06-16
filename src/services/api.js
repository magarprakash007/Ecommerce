// API service for handling all API calls
const API_BASE_URL = 'https://api.escuelajs.co/api/v1';

// Get all products
export const getAllProducts = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
};

// Get single product by ID
export const getProductById = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch product');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
};

// Get products by category
export const getProductsByCategory = async (categoryId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products by category');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching products by category:', error);
        return [];
    }
};

// Get all categories
export const getAllCategories = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories`);
        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
};

// Add new product (for demonstration)
export const addProduct = async (productData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        if (!response.ok) {
            throw new Error('Failed to add product');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error adding product:', error);
        return null;
    }
};

// Update product
export const updateProduct = async (id, productData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        if (!response.ok) {
            throw new Error('Failed to update product');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating product:', error);
        return null;
    }  
};

// Delete product
export const deleteProduct = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Failed to delete product');
        }
        return true;
    } catch (error) {
        console.error('Error deleting product:', error);
        return false;
    }
};