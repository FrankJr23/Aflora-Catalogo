import React from 'react';
import CardProduto from './CardProdutos.jsx';

const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '40px 20px',
    gap: '30px'
    };

const ProdutoGrid = ({ produtos }) => {
    return (
        <section>
        <h2 style={{ textAlign: 'center', marginTop: '30px', color: '#527A5B', fontSize: '2em' }}>
            Nossos Produtos - Aflorando Seus Melhores Momentos!
        </h2>
        <div style={gridStyle}>
            {produtos.map(produto => (
            <CardProduto key={produto.id} produto={produto} />
            ))}
        </div>
        </section>
    );
};

export default ProdutoGrid;