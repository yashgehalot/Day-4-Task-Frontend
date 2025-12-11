import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MyNavbar from './Components/MyNavbar';
import Home from './Components/Home';
import Footer from './Components/Footer';
import Additem from './Components/Add Item';

function App() {
  return (
    // 2. BrowserRouter MUST wrap the entire application
    <BrowserRouter>
      
      <div className="d-flex flex-column min-vh-100">
        
        {/* Navigation stays visible on all pages */}
        <MyNavbar />

        <main className="flex-grow-1">
          {/* 3. Routes decide which page to show based on the URL */}
          <Routes>
            {/* Show Home only when path is "/" */}
            <Route path="/" element={<Home />} />
            
            {/* Show Add Item Form only when path is "/add-item" */}
            <Route path="/add-item" element={<Additem />} />
          </Routes>
        </main>

        {/* Footer stays visible on all pages */}
        <Footer />
        
      </div>

    </BrowserRouter>
  );
}

export default App;