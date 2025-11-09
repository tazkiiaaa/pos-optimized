import React from 'react';
import { Virtuoso } from 'react-virtuoso';
import ProductRow from './ProductRow';

const ProductList = ({ filteredProducts, onAddToCart }) => {
return (
<Virtuoso
style={{ height: 600, width: '100%' }}
totalCount={filteredProducts.length}
itemContent={(index) => (
<div
key={filteredProducts[index].id} // key penting untuk virtual list
style={{
padding: '10px 0',
borderBottom: '1px solid #eee',
}}
> <ProductRow
         product={filteredProducts[index]}
         onAddToCart={onAddToCart}
       /> </div>
)}
/>
);
};

export default ProductList;
