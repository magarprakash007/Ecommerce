import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Cart from './components/Cart';
import './App.css';
import { ToastContainer } from 'react-toastify';

function App() {
    return (
        <Router>
            <CartProvider>
                <div className="App">
                    <Navbar />
                    <ToastContainer />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/products" element={<Products />} />
                            <Route path="/product/:id" element={<ProductDetails />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/cart" element={<Cart />} />
                        </Routes>
                    </main>
                    
                    <footer style={styles.footer}>
                        <p>&copy; 2024 Fake Store. All rights reserved.</p>
                    </footer>
                </div>
            </CartProvider>
        </Router>
    );
}

const styles = {
    footer: {
        backgroundColor: '#2c3e50',
        color: 'white',
        textAlign: 'center',
        padding: '20px',
        marginTop: '50px',
    },
};

export default App;