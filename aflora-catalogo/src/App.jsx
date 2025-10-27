import React from 'react';

import Navbar from './components/Navbar';
import ProdutoGrid from './components/ProdutoGrid';
import Footer from './components/Footer';

import { produtos } from './data/produtos';

function App() {
  return (
    <div className="App">
      
      <Navbar />
      
      <main style={{ minHeight: '80vh' }}>
        
        <ProdutoGrid produtos={produtos} />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;