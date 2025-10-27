import React from 'react';

const footerStyle = {
    backgroundColor: '#38473B',
    color: 'white',
    padding: '30px 0',
    textAlign: 'center',
    marginTop: '50px',
    fontSize: '0.9em',
    };

    const infoContainer = {
        display: 'flex',
        justifyContent: 'space-around',
        maxWidth: '900px',
        margin: '0 auto 20px auto',
        padding: '0 20px',
        borderBottom: '1px solid #527A5B',
        paddingBottom: '15px'
    };

    const linkStyle = {
        color: '#95C189',
        textDecoration: 'none',
        margin: '0 10px',
    };

    const Footer = () => {
    return (
        <footer style={footerStyle}>
            <div style={infoContainer}>
                <div>
                    <h4>AFlora Endereço</h4>
                    <p>Alameda das Ervas, 404 - Bairro Orgânico</p>
                </div>
                <div>
                    <h4>Redes Sociais</h4>
                    <a href="#instagram" style={linkStyle}>Instagram</a> |
                    <a href="#facebook" style={linkStyle}>Facebook</a>
                </div>
            </div>
            <p>&copy; {new Date().getFullYear()} AFlora. Beleza que vem da terra.</p>
        </footer>
    );
};

export default Footer;