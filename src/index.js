import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import App from './App';
import { ScrollToTop } from './components';
import { CartContextProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishContext';
import { AuthProvider } from './context/AuthContext';
import Snowfall from "react-snowfall";


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartContextProvider>
         <WishlistProvider>
          <ScrollToTop />
          <Snowfall color="#82C3D9" />
          <ToastContainer closeButton={false} autoClose={3000} position='bottom-right'/>
          <App />
         </WishlistProvider>
        </CartContextProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);


