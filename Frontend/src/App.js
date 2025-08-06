import React from "react";
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
//components
import Principal from "./pages/Principal";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import User from "./components/User";
import CarritoPage from "./components/CarritoPage";

function App() {
  return (
    <CartProvider>
      <div>
        <Routes>
          <Route path="/" element={<Principal/>}/>
          <Route path="/Login" element={<Login/>}/>
          <Route path="/Register" element={<Register/>}/>
          <Route path="/Admin" element={<Admin/>}/>
          <Route path="/User" element={<User/>}/>
          <Route path="/carrito" element={<CarritoPage/>}/>
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
