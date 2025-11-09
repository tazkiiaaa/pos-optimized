import React, { useState, useCallback, useEffect } from 'react';
import debounce from 'lodash.debounce';

const SearchBar = ({ onSearch }) => {
const [input, setInput] = useState('');

// useCallback + debounce agar fungsi stabil
const debouncedSearch = useCallback(
debounce((value) => {
onSearch(value);
}, 300),
[onSearch] // dependensi onSearch, kalau parent ganti fungsi baru, debounce ikut update
);

// Cleanup debounce saat komponen unmount
useEffect(() => {
return () => {
debouncedSearch.cancel();
};
}, [debouncedSearch]);

const handleChange = (e) => {
const value = e.target.value;
setInput(value);
debouncedSearch(value);
};

return (
<input
type="text"
placeholder="Cari produk..."
value={input}
onChange={handleChange}
style={{
width: '100%',
padding: '10px',
fontSize: '16px',
borderRadius: '6px',
border: '1px solid #ccc',
marginBottom: '16px',
}}
/>
);
};

export default SearchBar;
