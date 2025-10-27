import React from 'react';

const cardStyle = {
    border: '1px solid #D9E4DD',
    borderRadius: '12px',
    padding: '20px',
    margin: '10px',
    width: '300px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
    };

const imagemStyle = {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '15px',
};

const buttonStyle = {
    backgroundColor: '#95C189',
    color: '#333',
    border: 'none',
    padding: '12px 15px',
    borderRadius: '25px',
    cursor: 'pointer',
    marginTop: '15px',
    fontWeight: 'bold',
};

const CardProduto = ({ produto }) => {
const { nome, descricao, preco, imagem } = produto;

const handleAdicionarCarrinho = () => {
    alert(`"${nome}" adicionado à sacola!`);
};

    return (
        <div style={cardStyle}>
        <img
            src={imagem}
            alt={`Imagem de ${nome}`}
            style={imagemStyle}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/300x220?text=AFlora' }}
        />
        <div>
            <h3 style={{ margin: '5px 0', color: '#527A5B' }}>{nome}</h3>
            <p style={{ fontSize: '0.9em', color: '#666', minHeight: '50px' }}>{descricao}</p>
            <p style={{ fontWeight: 'bolder', color: '#527A5B', fontSize: '1.3em' }}>
                R$ {preco.toFixed(2).replace('.', ',')}
            </p>
        </div>
        <button style={buttonStyle} onClick={handleAdicionarCarrinho}>
            Comprar Agora
        </button>
        </div>
    );
};

export default CardProduto;