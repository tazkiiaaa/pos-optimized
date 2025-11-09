import React from 'react';

// React.memo mencegah re-render jika props tidak berubah
const ProductRow = React.memo(({ product, onAddToCart }) => {
    console.log('Render:', product.name);
return (
<div
style={{
padding: '12px',
borderBottom: '1px solid #eee',
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
}}
> <div> <strong>{product.name}</strong> • {product.brand} • {product.category} <br /> <small>Stok: {product.stock}</small> </div> <div>
Rp{product.price.toLocaleString('id-ID')}
<button
onClick={() => onAddToCart(product)}
style={{
marginLeft: '12px',
padding: '4px 8px',
backgroundColor: '#4CAF50',
color: 'white',
border: 'none',
borderRadius: '4px',
cursor: 'pointer',
}}
>
+ </button> </div> </div>
);
});

export default ProductRow;
