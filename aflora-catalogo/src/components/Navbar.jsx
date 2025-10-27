import React from 'react';

const navStyle = {
    backgroundColor: '#527A5B',
    padding: '15px 20px',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    };

const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    marginLeft: '20px',
    fontWeight: 'bold',
    };

const Navbar = () => {
    return (
        <nav style={navStyle}>
        <h1 style={{ margin: 0, fontSize: '1.5em' }}>AFlora Cosméticos Naturais</h1>
        <div>
            <a href="#produtos" style={linkStyle}>Produtos</a>
            <a href="#sobre" style={linkStyle}>Sobre</a>
            <a href="#contato" style={linkStyle}>Contato</a>
        </div>
        </nav>
    );
    };

export default Navbar;